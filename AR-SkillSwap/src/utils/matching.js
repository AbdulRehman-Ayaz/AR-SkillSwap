function normalize(str = '') {
  return str.trim().toLowerCase();
}

function skillsOverlap(skillA, skillB) {
  const a = normalize(skillA);
  const b = normalize(skillB);
  if (!a || !b) return false;
  return a === b || a.includes(b) || b.includes(a);
}

/**
 * Computes how well `candidate` matches `activeStudent`.
 * - 2-Way Mutual Match: active offers what candidate wants AND candidate offers what active wants.
 * - 1-Way (Learn): candidate offers what active wants.
 * - 1-Way (Teach): active offers what candidate wants.
 */
export function computeSkillMatch(activeStudent, candidate) {
  if (!activeStudent || !candidate || activeStudent.id === candidate.id) {
    return {
      type: 'none',
      score: 0,
      theyTeachMe: [],
      iTeachThem: [],
      label: 'Explore',
    };
  }

  const theyTeachMe = candidate.offeredSkills.filter((cOffer) =>
    activeStudent.desiredSkills.some((aWant) => skillsOverlap(cOffer.name, aWant.name))
  );

  const iTeachThem = activeStudent.offeredSkills.filter((aOffer) =>
    candidate.desiredSkills.some((cWant) => skillsOverlap(aOffer.name, cWant.name))
  );

  if (theyTeachMe.length > 0 && iTeachThem.length > 0) {
    const bonus = Math.min(4, theyTeachMe.length + iTeachThem.length - 2);
    return {
      type: 'mutual',
      score: Math.min(100, 96 + bonus),
      theyTeachMe: theyTeachMe.map((s) => s.name),
      iTeachThem: iTeachThem.map((s) => s.name),
      label: '2-Way Mutual Match',
    };
  }

  if (theyTeachMe.length > 0) {
    return {
      type: 'can-learn',
      score: 74,
      theyTeachMe: theyTeachMe.map((s) => s.name),
      iTeachThem: [],
      label: 'Has Skill You Want',
    };
  }

  if (iTeachThem.length > 0) {
    return {
      type: 'can-teach',
      score: 60,
      theyTeachMe: [],
      iTeachThem: iTeachThem.map((s) => s.name),
      label: 'Wants Your Skill',
    };
  }

  return {
    type: 'none',
    score: 25,
    theyTeachMe: [],
    iTeachThem: [],
    label: 'Browse Peer',
  };
}

export function getInitials(name = '') {
  const clean = name.replace(/\(.*?\)/g, '').trim();
  const parts = clean.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'AR';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}
