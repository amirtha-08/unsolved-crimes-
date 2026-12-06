const notes = {
  elisa: {
    title: "Elisa Lam · 2013",
    kicker: "CASE 01 / LOS ANGELES",
    body: `<p>Elisa Lam was a 21-year-old Canadian student travelling in California. She was reported missing while staying at the Cecil Hotel in Los Angeles. Police later released elevator surveillance footage that attracted widespread online attention.</p><p>Her body was found in a rooftop water tank. The Los Angeles County medical examiner classified her death as accidental drowning, and investigators reported no evidence of foul play. The case is often presented online as an unsolved murder, but that description is inaccurate.</p><p><strong>What remains discussed:</strong> why the events unfolded as they did, and how online speculation grew around a case with an official finding.</p>`
  },
  zodiac: {
    title: "The Zodiac case · 1960s–1970s",
    kicker: "CASE 02 / NORTHERN CALIFORNIA",
    body: `<p>An unidentified person calling themself “Zodiac” sent letters and coded messages to newspapers during a series of attacks in Northern California. Some messages were deciphered, while others became part of a long-running public puzzle.</p><p><strong>What remains unknown:</strong> the sender's identity has not been conclusively established. Many people have proposed suspects, but public theories are not proof.</p>`
  },
  cooper: {
    title: "D. B. Cooper · 1971",
    kicker: "CASE 03 / UNITED STATES",
    body: `<p>In 1971, a person using the name Dan Cooper hijacked a passenger aircraft, received ransom money, and left the aircraft during the flight. The person was never conclusively identified.</p><p><strong>What remains unknown:</strong> the person's real identity and whether they survived. The FBI investigated the case for decades and later redirected resources to other priorities.</p>`
  },
  dahlia: {
    title: "The Black Dahlia · 1947",
    kicker: "CASE 04 / LOS ANGELES",
    body: `<p>Elizabeth Short was found murdered in Los Angeles in January 1947. The case received enormous press attention and became known as the Black Dahlia case.</p><p><strong>What remains unknown:</strong> no one was convicted of her murder. Numerous claims and proposed suspects have circulated, but none has been established as the proven answer.</p><p>Remember that Elizabeth Short was a real person, not simply a nickname or a mystery for entertainment.</p>`
  },
  alcatraz: {
    title: "The Alcatraz escape · 1962",
    kicker: "CASE 05 / SAN FRANCISCO BAY",
    body: `<p>Three prisoners—Frank Morris and brothers John and Clarence Anglin—escaped from Alcatraz in 1962. Authorities could not establish whether they survived after leaving the island.</p><p><strong>What remains unknown:</strong> their ultimate fate. The FBI closed its investigation in 1979 and transferred the matter to the U.S. Marshals Service.</p>`
  }
};
const dialog = document.getElementById('case-dialog');
document.querySelectorAll('.details-btn').forEach(button => {
  button.addEventListener('click', () => {
    const item = notes[button.dataset.case];
    document.getElementById('dialog-kicker').textContent = item.kicker;
    document.getElementById('dialog-title').textContent = item.title;
    document.getElementById('dialog-body').innerHTML = item.body;
    dialog.showModal();
  });
});
document.querySelector('.close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
document.querySelectorAll('.quiz-options button').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.quiz-options button').forEach(option => option.disabled = true);
    const result = document.getElementById('quiz-result');
    result.textContent = button.dataset.answer === 'right'
      ? 'Correct. Evidence and speculation should always be kept separate.'
      : 'Not quite. A careful reader checks reliable evidence and admits what is unknown.';
  });
});
