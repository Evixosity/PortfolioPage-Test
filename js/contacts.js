const cyberpunkCharacters = [
  {
    name: "Johnny Silverhand",
    email: "rockerboy.never.fade.away@samurai.net"
  },
  {
    name: "Goro Takemura",
    email: "honor.above.all@arasaka.jp"
  },
  {
    name: "Judy Alvarez",
    email: "braindance.editor.supreme@moxgang.net"
  },
  {
    name: "Panam Palmer",
    email: "desert.storm.rider@aldecaldos.com"
  },
  {
    name: "Viktor Vektor",
    email: "best.ripper.in.NC@watsons-clinic.net"
  },
  {
    name: "Jackie Welles",
    email: "future.legend.in.the.making@valentinos.com"
  },
  {
    name: "Evelyn Parker",
    email: "doll.with.ambition@clouds.biz"
  },
  {
    name: "Rogue Amendiares",
    email: "queen.of.fixers@afterlife.bar"
  },
  {
    name: "River Ward",
    email: "detective.seeking.truth@ncpd.gov"
  },
  {
    name: "Kerry Eurodyne",
    email: "still.got.it.choom@samurai.net"
  },
  {
    name: "Misty Olszewski",
    email: "spiritual.guide.tarot.reader@esoterica.shop"
  },
  {
    name: "Dexter DeShawn",
    email: "mr.big.leagues@dex-fixers.net"
  },
  {
    name: "Hanako Arasaka",
    email: "corporate.princess@arasaka.jp"
  },
  {
    name: "Adam Smasher",
    email: "full.borg.nightmare@arasaka-security.mil"
  },
  {
    name: "Alt Cunningham",
    email: "ghost.in.the.net@beyond-blackwall.ai"
  }
];

// Get random character
function getRandomCharacter() {
  const randomIndex = Math.floor(Math.random() * cyberpunkCharacters.length);
  return cyberpunkCharacters[randomIndex];
}

// Set placeholders on page load
window.addEventListener('DOMContentLoaded', () => {
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  
  if (nameInput && emailInput) {
    const character = getRandomCharacter();
    nameInput.placeholder = character.name;
    emailInput.placeholder = character.email;
    
    // Console easter egg
    console.log('%c🎮 Cyberpunk 2077 Easter Egg Activated! 🎮', 'color: #00ff41; font-size: 16px; font-weight: bold;');
    console.log(`%cCurrent character: ${character.name}`, 'color: #ffd5af; font-size: 14px;');
    console.log('%cRefresh to see another character!', 'color: #ffd5af; font-size: 12px;');
  }
});