import { useState } from 'react';
import {
  ArrowLeftRight,
  Check,
  CheckCircle2,
  Clock,
  Inbox,
  Link2,
  MessageSquare,
  Phone,
  Send,
  Star,
  X,
} from 'lucide-react';
import AvatarDisplay from './AvatarDisplay';

const STATUS_BADGE = {
  pending: 'bg-[#FFD1B3] text-[#0D0D0D]',
  accepted: 'bg-[#E0E4FF] text-[#0D0D0D]',
  completed: 'bg-[#95D600] text-[#0D0D0D]',
  rejected: 'bg-[#FFD6D6] text-[#0D0D0D]',
};

export default function DashboardView({
  activeStudent,
  students,
  exchanges,
  onAccept,
  onReject,
  onWithdraw,
  onComplete,
  onSendMessage,
  onCopySyncLink,
}) {
  const [filter, setFilter] = useState('all');
  const [completingId, setCompletingId] = useState(null);
  const [feedback, setFeedback] = useState('');
  const [rating, setRating] = useState(5);
  const [chatInputs, setChatInputs] = useState({});

  const myExchanges = exchanges.filter(
    (ex) => ex.fromStudentId === activeStudent.id || ex.toStudentId === activeStudent.id
  );

  const incomingPending = myExchanges.filter(
    (ex) => ex.toStudentId === activeStudent.id && ex.status === 'pending'
  );
  const sentPending = myExchanges.filter(
    (ex) => ex.fromStudentId === activeStudent.id && ex.status === 'pending'
  );
  const activeAccepted = myExchanges.filter((ex) => ex.status === 'accepted');
  const completedList = myExchanges.filter((ex) => ex.status === 'completed');

  const filteredExchanges = myExchanges.filter((ex) => {
    if (filter === 'all') return true;
    if (filter === 'incoming') return ex.toStudentId === activeStudent.id && ex.status === 'pending';
    if (filter === 'sent') return ex.fromStudentId === activeStudent.id && ex.status === 'pending';
    return ex.status === filter;
  });

  const findStudent = (id) => students.find((s) => s.id === id);

  const handleConfirmComplete = (exchangeId) => {
    onComplete(exchangeId, {
      rating,
      feedback: feedback.trim() || 'Great skill exchange session!',
    });
    setCompletingId(null);
    setFeedback('');
    setRating(5);
  };

  const handleSendChat = (exchangeId) => {
    const text = (chatInputs[exchangeId] || '').trim();
    if (!text) return;
    onSendMessage(exchangeId, text);
    setChatInputs((prev) => ({ ...prev, [exchangeId]: '' }));
  };

  const kpis = [
    { label: 'Incoming Requests', value: incomingPending.length, icon: Inbox, bg: 'bg-[#FFD1B3]' },
    { label: 'Sent Pending', value: sentPending.length, icon: Send, bg: 'bg-[#FFD6D6]' },
    { label: 'Active Swaps', value: activeAccepted.length, icon: Clock, bg: 'bg-[#E0E4FF]' },
    { label: 'Completed Swaps', value: completedList.length, icon: CheckCircle2, bg: 'bg-[#C8E2D6]' },
  ];

  const tabs = [
    { id: 'all', label: `All (${myExchanges.length})` },
    { id: 'incoming', label: `Incoming (${incomingPending.length})` },
    { id: 'sent', label: `Sent (${sentPending.length})` },
    { id: 'accepted', label: `Accepted (${activeAccepted.length})` },
    { id: 'completed', label: `Completed (${completedList.length})` },
    { id: 'rejected', label: 'Rejected' },
  ];

  return (
    <div className="animate-fade-up mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="space-y-6">
        {/* Online Multi-Tab / Cross-Device Sync Banner */}
        <div className="brutal-box flex flex-wrap items-center justify-between gap-4 bg-[#E0E4FF] p-4">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#0D0D0D]">
              Live Peer Sync & Session Coordination
            </p>
            <p className="text-xs font-medium text-[#0D0D0D]/80">
              Open a second tab on this PC for real-time live sync, or copy a Sync Link to connect
              with a peer on another device.
            </p>
          </div>
          <button
            type="button"
            onClick={onCopySyncLink}
            className="brutal-btn inline-flex items-center gap-1.5 bg-[#F5FF00] px-4 py-2 text-xs font-bold uppercase text-[#0D0D0D]"
          >
            <Link2 className="h-3.5 w-3.5" />
            Copy Live Sync Link
          </button>
        </div>

        {/* Prominent Incoming Requests Banner */}
        {incomingPending.length > 0 && (
          <div className="brutal-box space-y-3 bg-[#F5FF00] p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-editorial text-lg font-extrabold uppercase text-[#0D0D0D]">
                🔔 {incomingPending.length} Incoming Swap Request{incomingPending.length > 1 ? 's' : ''} Waiting for You
              </h2>
              <span className="border-2 border-[#0D0D0D] bg-[#0D0D0D] px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-[#F5FF00]">
                Accept to Unlock Chat & WhatsApp
              </span>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              {incomingPending.map((ex) => {
                const sender = findStudent(ex.fromStudentId);
                if (!sender) return null;
                return (
                  <div
                    key={ex.id}
                    className="flex flex-wrap items-center justify-between gap-3 border-2 border-[#0D0D0D] bg-[#FFFDF2] p-3.5"
                  >
                    <div className="flex items-center gap-2.5">
                      <AvatarDisplay student={sender} size="sm" />
                      <div>
                        <p className="text-xs font-extrabold text-[#0D0D0D]">{sender.name}</p>
                        <p className="text-[11px] font-bold text-[#0D0D0D]/80">
                          Offers {ex.offeredSkill} ↔ Wants {ex.requestedSkill}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => onAccept(ex.id)}
                        className="brutal-btn bg-[#95D600] px-3 py-1.5 text-[11px] font-extrabold uppercase text-[#0D0D0D]"
                      >
                        Accept & Connect
                      </button>
                      <button
                        type="button"
                        onClick={() => onReject(ex.id)}
                        className="brutal-btn bg-[#FFD6D6] px-2.5 py-1.5 text-[11px] font-bold uppercase text-[#0D0D0D]"
                      >
                        Decline
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* KPI Strip */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {kpis.map((kpi, idx) => {
            const Icon = kpi.icon;
            return (
              <div
                key={kpi.label}
                style={{ animationDelay: `${idx * 60}ms` }}
                className={`brutal-box brutal-box-hover flex items-center justify-between ${kpi.bg} p-5`}
              >
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#0D0D0D]/75">
                    {kpi.label}
                  </p>
                  <p className="mt-1 font-editorial text-3xl font-extrabold text-[#0D0D0D]">
                    {kpi.value}
                  </p>
                </div>
                <div className="flex h-11 w-11 items-center justify-center border-2 border-[#0D0D0D] bg-[#FFFDF2] text-[#0D0D0D]">
                  <Icon className="h-5 w-5" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`brutal-btn px-3.5 py-2 text-xs font-bold uppercase tracking-wider ${
                filter === tab.id ? 'bg-[#0D0D0D] text-[#F5FF00]' : 'bg-[#FFFDF2] text-[#0D0D0D]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Exchange List */}
        {filteredExchanges.length === 0 ? (
          <div className="brutal-box bg-[#FFFDF2] p-12 text-center">
            <ArrowLeftRight className="mx-auto h-8 w-8 text-[#0D0D0D]/40" />
            <h3 className="mt-3 font-editorial text-lg font-bold text-[#0D0D0D]">
              No exchanges in this view
            </h3>
            <p className="mt-1 text-xs font-medium text-[#0D0D0D]/70">
              Visit the Marketplace or Recommended tab to propose a new skill swap.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredExchanges.map((ex, idx) => {
              const isIncoming = ex.toStudentId === activeStudent.id;
              const peer = findStudent(isIncoming ? ex.fromStudentId : ex.toStudentId);
              if (!peer) return null;

              const iTeach = isIncoming ? ex.requestedSkill : ex.offeredSkill;
              const iLearn = isIncoming ? ex.offeredSkill : ex.requestedSkill;
              const whatsappDigits = (peer.contactNumber || '').replace(/[^\d]/g, '');

              return (
                <div
                  key={ex.id}
                  style={{ animationDelay: `${idx * 50}ms` }}
                  className="brutal-box bg-[#FFFDF2] p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-start gap-3.5">
                      <AvatarDisplay student={peer} size="md" />
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-editorial text-base font-bold text-[#0D0D0D]">
                            {peer.name}
                          </h3>
                          <span
                            className={`border-2 border-[#0D0D0D] px-2 py-0.5 text-[10px] font-extrabold uppercase ${
                              STATUS_BADGE[ex.status]
                            }`}
                          >
                            {ex.status}
                          </span>
                          <span className="border border-[#0D0D0D] bg-[#F4F4F1] px-2 py-0.5 text-[10px] font-bold uppercase text-[#0D0D0D]">
                            {isIncoming ? 'Incoming' : 'Sent'}
                          </span>
                        </div>

                        <p className="mt-1.5 text-xs font-bold text-[#0D0D0D]">
                          You teach <span className="bg-[#FFD1B3] px-1.5 py-0.5">{iTeach}</span>{' '}
                          ↔ You learn{' '}
                          <span className="bg-[#C8E2D6] px-1.5 py-0.5">{iLearn}</span>{' '}
                          <span className="text-[#0D0D0D]/60">· {ex.format}</span>
                        </p>

                        {ex.note && (
                          <p className="mt-2 border-l-4 border-[#0D0D0D] bg-[#FAF3C0] px-3 py-2 text-xs font-medium text-[#0D0D0D]">
                            “{ex.note}”
                          </p>
                        )}

                        {(ex.status === 'accepted' || ex.status === 'completed') && peer.contactNumber && (
                          <div className="mt-2 flex flex-wrap items-center gap-2">
                            <span className="inline-flex items-center gap-1 border border-[#0D0D0D] bg-[#E0E4FF] px-2.5 py-1 text-[11px] font-bold">
                              <Phone className="h-3 w-3" />
                              {peer.contactNumber}
                            </span>
                            {whatsappDigits && (
                              <a
                                href={`https://wa.me/${whatsappDigits}`}
                                target="_blank"
                                rel="noreferrer"
                                className="brutal-btn inline-flex items-center gap-1 bg-[#95D600] px-2.5 py-1 text-[11px] font-bold uppercase text-[#0D0D0D]"
                              >
                                Connect on WhatsApp
                              </a>
                            )}
                          </div>
                        )}

                        {ex.status === 'completed' && ex.feedback && (
                          <div className="mt-2 flex items-center gap-2 text-xs font-bold text-[#0D0D0D]">
                            <span className="inline-flex items-center gap-0.5 border border-[#0D0D0D] bg-[#F5FF00] px-2 py-0.5">
                              <Star className="h-3.5 w-3.5 fill-[#0D0D0D] text-[#0D0D0D]" />
                              {ex.rating || 5}/5
                            </span>
                            <span>— {ex.feedback}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap items-center gap-2">
                      {ex.status === 'pending' && isIncoming && (
                        <>
                          <button
                            type="button"
                            onClick={() => onAccept(ex.id)}
                            className="brutal-btn inline-flex items-center gap-1 bg-[#95D600] px-3.5 py-2 text-xs font-bold uppercase text-[#0D0D0D]"
                          >
                            <Check className="h-3.5 w-3.5" />
                            Accept
                          </button>
                          <button
                            type="button"
                            onClick={() => onReject(ex.id)}
                            className="brutal-btn inline-flex items-center gap-1 bg-[#FFD6D6] px-3.5 py-2 text-xs font-bold uppercase text-[#0D0D0D]"
                          >
                            <X className="h-3.5 w-3.5" />
                            Reject
                          </button>
                        </>
                      )}

                      {ex.status === 'pending' && !isIncoming && (
                        <button
                          type="button"
                          onClick={() => onWithdraw(ex.id)}
                          className="brutal-btn bg-[#FFFDF2] px-3.5 py-2 text-xs font-bold uppercase text-[#0D0D0D]"
                        >
                          Withdraw
                        </button>
                      )}

                      {ex.status === 'accepted' && completingId !== ex.id && (
                        <button
                          type="button"
                          onClick={() => setCompletingId(ex.id)}
                          className="brutal-btn inline-flex items-center gap-1.5 bg-[#0D0D0D] px-3.5 py-2 text-xs font-bold uppercase text-[#F5FF00]"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Mark Completed
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Direct Peer Messaging Thread (for Pending/Accepted swaps) */}
                  {(ex.status === 'accepted' || ex.status === 'pending' || ex.status === 'completed') && (
                    <div className="mt-4 border-t-2 border-[#0D0D0D] pt-3">
                      <p className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#0D0D0D]/70">
                        <MessageSquare className="h-3.5 w-3.5" />
                        Session Coordination Messages
                      </p>
                      {ex.messages && ex.messages.length > 0 && (
                        <div className="mt-2 space-y-1.5">
                          {ex.messages.map((msg, mIdx) => {
                            const isMe = msg.senderId === activeStudent.id;
                            const sender = findStudent(msg.senderId);
                            return (
                              <div
                                key={mIdx}
                                className={`border border-[#0D0D0D] px-3 py-1.5 text-xs ${
                                  isMe ? 'bg-[#E0E4FF]' : 'bg-[#FAF3C0]'
                                }`}
                              >
                                <span className="font-bold">
                                  {isMe ? 'You' : sender?.name.split(' ')[0]}:
                                </span>{' '}
                                {msg.text}{' '}
                                <span className="text-[10px] text-[#0D0D0D]/55">
                                  ({msg.timestamp})
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      )}
                      <div className="mt-2 flex gap-2">
                        <input
                          type="text"
                          value={chatInputs[ex.id] || ''}
                          onChange={(e) =>
                            setChatInputs((prev) => ({ ...prev, [ex.id]: e.target.value }))
                          }
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              handleSendChat(ex.id);
                            }
                          }}
                          placeholder="Coordinate time, campus library, or Google Meet link..."
                          className="flex-1 border-2 border-[#0D0D0D] bg-[#FAF3C0]/50 px-3 py-1.5 text-xs font-medium focus:bg-white focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => handleSendChat(ex.id)}
                          className="brutal-btn bg-[#0D0D0D] px-3 py-1.5 text-xs font-bold uppercase text-[#F5FF00]"
                        >
                          Send
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Inline Completion Feedback Form */}
                  {completingId === ex.id && (
                    <div className="animate-fade-up mt-4 border-2 border-[#0D0D0D] bg-[#C8E2D6] p-4">
                      <p className="text-xs font-extrabold uppercase tracking-wider text-[#0D0D0D]">
                        Complete Swap & Leave Peer Feedback
                      </p>
                      <div className="mt-2 flex flex-wrap items-center gap-3">
                        <div className="flex items-center gap-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              type="button"
                              onClick={() => setRating(star)}
                              className="p-0.5 transition-transform hover:scale-110"
                            >
                              <Star
                                className={`h-4 w-4 ${
                                  star <= rating
                                    ? 'fill-[#F5FF00] text-[#0D0D0D]'
                                    : 'text-[#0D0D0D]/30'
                                }`}
                              />
                            </button>
                          ))}
                        </div>
                        <input
                          type="text"
                          value={feedback}
                          onChange={(e) => setFeedback(e.target.value)}
                          placeholder="Quick note about what you learned..."
                          className="min-w-[220px] flex-1 border-2 border-[#0D0D0D] bg-[#FFFDF2] px-3 py-1.5 text-xs font-medium focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => handleConfirmComplete(ex.id)}
                          className="brutal-btn bg-[#0D0D0D] px-3.5 py-1.5 text-xs font-bold uppercase text-[#F5FF00]"
                        >
                          Confirm Complete
                        </button>
                        <button
                          type="button"
                          onClick={() => setCompletingId(null)}
                          className="px-2.5 py-1.5 text-xs font-bold uppercase text-[#0D0D0D]"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
