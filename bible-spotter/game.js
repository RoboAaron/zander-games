const FIELD_SIZE = 3;
const SPOT_MS = 1100;
const STORE_KEY = "bible-spotter-collection-v1";
const SOUND_KEY = "zander-sound";
const BURST_COLORS = ["#ffd166", "#ff8fab", "#8ecae6", "#c8f76b", "#ffffff", "#f6a04d"];

const GROUPS = {
  beginnings: { name: "In the beginning", color: "#3f9a4a" },
  family: { name: "God's promise family", color: "#d9a441" },
  rescue: { name: "God saves", color: "#3d6ea8" },
  kings: { name: "Kings and friends", color: "#7c6cd6" },
  prophets: { name: "God's messengers", color: "#c96f4a" },
  born: { name: "Jesus is born", color: "#e6c15a" },
  jesus: { name: "Jesus the Rescuer", color: "#e85d75" },
  church: { name: "Jesus' people", color: "#2f9d8f" },
};

// Each person has a main picture, scene pictures, and original kid facts.
// Facts stay true to Scripture and gentle enough for solo play.
const PEOPLE = [
  {
    slug: "adam", name: "Adam", group: "beginnings",
    scenes: ["garden", "animals", "rest"],
    sceneNames: { garden: "The garden", animals: "The animals", rest: "God's good rest" },
    facts: [
      "Adam was the first man. God made him from the dust and breathed life into him.",
      "God made people in his image, to show what he is like.",
      "Adam and Eve turned away from God. All people have sinned.",
      "God promised a Rescuer. Jesus is that Rescuer.",
    ],
  },
  {
    slug: "eve", name: "Eve", group: "beginnings",
    scenes: ["garden", "helper", "image"],
    sceneNames: { garden: "The garden", helper: "A helper", image: "Made like God" },
    facts: [
      "Eve was the first woman. God made her as a helper for Adam.",
      "God made people in his image, male and female.",
      "The snake lied, and Eve and Adam hid from God.",
      "God still loved them, and he promised a Savior who would beat the enemy.",
    ],
  },
  {
    slug: "noah", name: "Noah", group: "beginnings",
    scenes: ["ark", "animals", "rainbow"],
    sceneNames: { ark: "The ark", animals: "The animals", rainbow: "The rainbow" },
    facts: [
      "Noah walked with God. People were cruel, and God sent a flood.",
      "God told Noah to build an ark. The animals came in, two by two.",
      "God saved Noah's family and the animals in the ark.",
      "Then God set a rainbow in the sky and promised mercy.",
    ],
  },
  {
    slug: "abraham", name: "Abraham", group: "family",
    scenes: ["stars", "journey", "promise"],
    sceneNames: { stars: "The stars", journey: "The journey", promise: "God's promise" },
    facts: [
      "God called Abraham to go to a new land, and Abraham went.",
      "God promised Abraham a family as many as the stars.",
      "God promised that every people would be blessed through Abraham's family.",
      "That blessing comes through Jesus, the Rescuer.",
    ],
  },
  {
    slug: "sarah", name: "Sarah", group: "family",
    scenes: ["tent", "laugh", "son"],
    sceneNames: { tent: "The tent", laugh: "Sarah laughed", son: "The promised son" },
    facts: [
      "Sarah was Abraham's wife. God promised they would have a son.",
      "Sarah laughed, because she was old. Nothing is too hard for God.",
      "God kept his promise. Sarah had a son named Isaac.",
      "God's promises are true, even when they take a long time.",
    ],
  },
  {
    slug: "isaac", name: "Isaac", group: "family",
    scenes: ["well", "blessing", "family"],
    sceneNames: { well: "The well", blessing: "God's blessing", family: "The family" },
    facts: [
      "Isaac was the son God promised to Abraham and Sarah.",
      "God provided a ram instead of Isaac. God is the one who provides.",
      "God blessed Isaac and kept the family promise going.",
      "Later God gave his own Son, Jesus, for us.",
    ],
  },
  {
    slug: "rebekah", name: "Rebekah", group: "family",
    scenes: ["well", "water", "kindness"],
    sceneNames: { well: "The well", water: "Water for the camels", kindness: "Kind Rebekah" },
    facts: [
      "Rebekah came to the well and gave water to a thirsty traveler and his camels.",
      "God led Abraham's servant to Rebekah.",
      "Rebekah became Isaac's wife, and God kept his promise.",
      "God cares for his people and leads them.",
    ],
  },
  {
    slug: "jacob", name: "Jacob", group: "family",
    scenes: ["ladder", "wrestle", "family"],
    sceneNames: { ladder: "The ladder dream", wrestle: "God blessed Jacob", family: "Jacob's family" },
    facts: [
      "Jacob dreamed of a ladder to heaven, and God said, I am with you.",
      "Jacob was not perfect. God still kept his promise to him.",
      "God gave Jacob a new name, Israel.",
      "Jesus came from this family, just as God promised.",
    ],
  },
  {
    slug: "joseph", name: "Joseph", group: "family",
    scenes: ["coat", "egypt", "forgive"],
    sceneNames: { coat: "The colorful coat", egypt: "In Egypt", forgive: "Joseph forgave" },
    facts: [
      "Joseph was Jacob's son. His brothers were jealous and sold him.",
      "People meant to hurt Joseph. God used it to save many lives.",
      "God made Joseph a leader in Egypt, and there was food in the famine.",
      "Joseph forgave his brothers. God can bring good out of hard things.",
    ],
  },
  {
    slug: "moses", name: "Moses", group: "rescue",
    scenes: ["basket", "bush", "sea"],
    sceneNames: { basket: "The basket", bush: "The burning bush", sea: "Through the sea" },
    facts: [
      "Baby Moses was hidden in a basket on the river, and God kept him safe.",
      "God spoke to Moses from a bush that burned and did not burn up.",
      "God opened the sea and led his people out of slavery. He saves.",
      "God gave good rules. They show our sin. They do not save us.",
    ],
  },
  {
    slug: "miriam", name: "Miriam", group: "rescue",
    scenes: ["watch", "song", "sister"],
    sceneNames: { watch: "Watching baby Moses", song: "Miriam's song", sister: "Moses' sister" },
    facts: [
      "Miriam was Moses' big sister. She watched the basket on the river.",
      "God used Miriam to help keep baby Moses safe.",
      "After God opened the sea, Miriam sang and praised him.",
      "God saves his people, and they thank him.",
    ],
  },
  {
    slug: "aaron", name: "Aaron", group: "rescue",
    scenes: ["helper", "priest", "speak"],
    sceneNames: { helper: "Moses' helper", priest: "The priest", speak: "Aaron spoke" },
    facts: [
      "Aaron was Moses' brother. God sent Aaron to help Moses speak.",
      "Aaron became the priest who served God for the people.",
      "God's people needed a priest, because they could not save themselves.",
      "Jesus is our great high priest. He brings us to God.",
    ],
  },
  {
    slug: "joshua", name: "Joshua", group: "rescue",
    scenes: ["walls", "lead", "promise"],
    sceneNames: { walls: "The walls fell", lead: "Joshua led", promise: "God's promise" },
    facts: [
      "Joshua led God's people after Moses.",
      "God told Joshua to be strong and brave, because God was with him.",
      "At Jericho the walls fell down. God won the battle.",
      "God keeps his promises and goes with his people.",
    ],
  },
  {
    slug: "rahab", name: "Rahab", group: "rescue",
    scenes: ["window", "trust", "family"],
    sceneNames: { window: "The window", trust: "Rahab trusted God", family: "Rahab's family" },
    facts: [
      "Rahab lived in Jericho. She hid the spies and trusted the God of Israel.",
      "God saved Rahab and her family when the walls fell.",
      "Rahab's story shows that God welcomes people who trust him.",
      "Jesus came from a family that includes Rahab. God keeps his promise.",
    ],
  },
  {
    slug: "deborah", name: "Deborah", group: "rescue",
    scenes: ["palm", "wise", "lead"],
    sceneNames: { palm: "Under the palm", wise: "Wise Deborah", lead: "Deborah led" },
    facts: [
      "Deborah was a wise leader. People came to her for help.",
      "God spoke through Deborah, and she trusted him.",
      "Deborah led with courage when God's people were afraid.",
      "God raises up helpers, and he is the one who saves.",
    ],
  },
  {
    slug: "gideon", name: "Gideon", group: "rescue",
    scenes: ["fleece", "angel", "trumpets"],
    sceneNames: { fleece: "The fleece", angel: "The angel", trumpets: "Trumpets and lamps" },
    facts: [
      "Gideon was afraid, and God said, I am with you.",
      "God made Gideon's army small so everyone would know God saved them.",
      "Gideon's men blew trumpets and held lamps, and God won.",
      "The win belonged to God, not to Gideon's strength.",
    ],
  },
  {
    slug: "ruth", name: "Ruth", group: "kings",
    scenes: ["glean", "loyal", "family"],
    sceneNames: { glean: "Gathering grain", loyal: "Ruth stayed", family: "A new family" },
    facts: [
      "Ruth loved Naomi and stayed with her. She said, your God will be my God.",
      "Ruth gathered leftover grain in the fields to care for Naomi.",
      "God provided a family for Ruth, and she became a mother in Israel.",
      "Jesus came from Ruth's family line. God was writing a bigger story.",
    ],
  },
  {
    slug: "samuel", name: "Samuel", group: "kings",
    scenes: ["called", "listen", "anoint"],
    sceneNames: { called: "God called Samuel", listen: "Samuel listened", anoint: "Samuel anointed David" },
    facts: [
      "When Samuel was a boy, God called his name in the night.",
      "Samuel said, Speak, Lord, for your servant is listening.",
      "Samuel grew up to tell God's words to the people.",
      "God still speaks through the Bible, and it is true.",
    ],
  },
  {
    slug: "david", name: "David", group: "kings",
    scenes: ["sheep", "harp", "giant"],
    sceneNames: { sheep: "The sheep", harp: "David's harp", giant: "David and the giant" },
    facts: [
      "David was a shepherd boy. He cared for the sheep.",
      "David played the harp and sang songs to God.",
      "David trusted God, and God helped him when a giant came.",
      "God promised David a King whose throne would last forever. Jesus is that King.",
    ],
  },
  {
    slug: "jonathan", name: "Jonathan", group: "kings",
    scenes: ["friend", "loyal", "gift"],
    sceneNames: { friend: "A true friend", loyal: "Jonathan was loyal", gift: "Jonathan's gift" },
    facts: [
      "Jonathan was King Saul's son, and he became David's faithful friend.",
      "Jonathan loved David and helped keep him safe.",
      "A true friend is loyal, even when it is hard.",
      "Jesus is the friend who loved us first and laid down his life.",
    ],
  },
  {
    slug: "solomon", name: "Solomon", group: "kings",
    scenes: ["wisdom", "temple", "pray"],
    sceneNames: { wisdom: "Solomon asked for wisdom", temple: "The temple", pray: "Solomon prayed" },
    facts: [
      "Solomon was David's son. God told him to ask for what he wanted.",
      "Solomon asked for wisdom to lead God's people, and God was pleased.",
      "Solomon built a temple so the people could worship God.",
      "Jesus is greater than Solomon. He is the wise King forever.",
    ],
  },
  {
    slug: "elijah", name: "Elijah", group: "prophets",
    scenes: ["ravens", "fire", "whisper"],
    sceneNames: { ravens: "The ravens", fire: "Fire from heaven", whisper: "A still small voice" },
    facts: [
      "Elijah was God's prophet. He told the people to worship the one true God.",
      "When there was no rain, God sent ravens to bring Elijah food.",
      "God answered with fire from heaven, so the people would know he is God.",
      "Later God spoke to Elijah in a gentle whisper. God is near.",
    ],
  },
  {
    slug: "elisha", name: "Elisha", group: "prophets",
    scenes: ["oil", "help", "river"],
    sceneNames: { oil: "The oil", help: "Elisha helped", river: "At the river" },
    facts: [
      "Elisha followed Elijah and became God's prophet.",
      "God used Elisha to help a poor widow. The oil kept pouring until the jars were full.",
      "Elisha cared for people in need because God cares.",
      "God's power is for his glory, and he is kind to the weak.",
    ],
  },
  {
    slug: "jonah", name: "Jonah", group: "prophets",
    scenes: ["boat", "fish", "city"],
    sceneNames: { boat: "The boat", fish: "The big fish", city: "Nineveh" },
    facts: [
      "God told Jonah to go to Nineveh. Jonah ran the other way.",
      "God sent a big fish, and Jonah was inside for three days.",
      "Jonah prayed, and God brought him out. God is merciful.",
      "Jonah went to Nineveh, and God showed mercy to that city too.",
    ],
  },
  {
    slug: "daniel", name: "Daniel", group: "prophets",
    scenes: ["pray", "lions", "angel"],
    sceneNames: { pray: "Daniel prayed", lions: "The lions", angel: "God's angel" },
    facts: [
      "Daniel loved God and prayed, even when a new rule said not to.",
      "Daniel was put in a den of lions because he kept praying.",
      "God sent an angel and shut the lions' mouths. Daniel was safe.",
      "God is able to save. We can pray to him as Father.",
    ],
  },
  {
    slug: "friends", name: "Three friends", group: "prophets",
    scenes: ["furnace", "fourth", "worship"],
    sceneNames: { furnace: "The furnace", fourth: "God was with them", worship: "They worshiped God" },
    facts: [
      "Shadrach, Meshach, and Abednego would not bow to a pretend god.",
      "They were thrown into a hot furnace, and God was with them in the fire.",
      "They came out safe. The fire had not hurt them.",
      "There is one true God. He is with his people.",
    ],
  },
  {
    slug: "esther", name: "Esther", group: "prophets",
    scenes: ["queen", "brave", "people"],
    sceneNames: { queen: "Queen Esther", brave: "Esther was brave", people: "Esther's people" },
    facts: [
      "Esther became queen. God had placed her there for such a time as this.",
      "Esther was brave and spoke up to save her people.",
      "God protected his people, even when the story looked scary.",
      "God is at work, even when we cannot see all of his plan.",
    ],
  },
  {
    slug: "nehemiah", name: "Nehemiah", group: "prophets",
    scenes: ["walls", "pray", "build"],
    sceneNames: { walls: "The broken walls", pray: "Nehemiah prayed", build: "They built" },
    facts: [
      "Nehemiah heard that Jerusalem's walls were broken, and he prayed.",
      "God gave Nehemiah favor, and he went to help rebuild.",
      "The people worked together, and God helped them finish the wall.",
      "When we are sad, we can pray, and God hears.",
    ],
  },
  {
    slug: "isaiah", name: "Isaiah", group: "prophets",
    scenes: ["promise", "child", "scroll"],
    sceneNames: { promise: "God's promise", child: "A promised child", scroll: "Isaiah's scroll" },
    facts: [
      "Isaiah was God's prophet. He told the people God's words.",
      "God promised a child who would be God and King. Jesus is that child.",
      "Isaiah said the coming King would be called Wonderful Counselor, Mighty God.",
      "The whole Bible lifts up Jesus.",
    ],
  },
  {
    slug: "mary", name: "Mary", group: "born",
    scenes: ["angel", "manger", "song"],
    sceneNames: { angel: "The angel", manger: "The manger", song: "Mary's song" },
    facts: [
      "An angel told Mary that Jesus, God's Son forever, would be born.",
      "Mary trusted God and said yes to his plan.",
      "Jesus, God with us, was born and laid where the animals eat.",
      "Mary praised God. He is the Savior.",
    ],
  },
  {
    slug: "josephm", name: "Joseph the carpenter", group: "born",
    scenes: ["dream", "journey", "care"],
    sceneNames: { dream: "Joseph's dream", journey: "The journey", care: "Joseph cared" },
    facts: [
      "An angel told Joseph the baby is from the Holy Spirit, and Jesus will save his people.",
      "Joseph obeyed God and took Mary as his wife.",
      "Mary and Joseph went to Bethlehem, and God kept his promise.",
      "Joseph cared for Mary and for Jesus, the Rescuer.",
    ],
  },
  {
    slug: "shepherds", name: "Shepherds", group: "born",
    scenes: ["night", "angel", "manger"],
    sceneNames: { night: "Night with the sheep", angel: "The angel", manger: "At the manger" },
    facts: [
      "Shepherds were watching their sheep at night.",
      "The angel said do not be afraid, because the Lord, Jesus the Rescuer, is born.",
      "The shepherds hurried to see Jesus in the manger.",
      "The shepherds praised God and told people that Jesus the Rescuer was born.",
    ],
  },
  {
    slug: "wisemen", name: "Wise men", group: "born",
    scenes: ["star", "gifts", "worship"],
    sceneNames: { star: "The star", gifts: "The gifts", worship: "They worshiped" },
    facts: [
      "Wise men saw a star and traveled a long way.",
      "Wise men followed the star and worshiped Jesus the King.",
      "They brought gifts because Jesus is worthy of honor.",
      "Jesus is the King, and people from every land can worship him.",
    ],
  },
  {
    slug: "simeon", name: "Simeon", group: "born",
    scenes: ["temple", "baby", "thanks"],
    sceneNames: { temple: "In the temple", baby: "Simeon held Jesus", thanks: "Simeon thanked God" },
    facts: [
      "Simeon was waiting for God to send the Rescuer.",
      "God promised Simeon he would see the Lord's Rescuer before he died.",
      "Mary and Joseph brought baby Jesus to the temple, and Simeon held him.",
      "Simeon thanked God. He had seen the Savior.",
    ],
  },
  {
    slug: "anna", name: "Anna", group: "born",
    scenes: ["temple", "pray", "news"],
    sceneNames: { temple: "In the temple", pray: "Anna prayed", news: "Anna told the news" },
    facts: [
      "Anna worshiped God in the temple with prayer, day and night.",
      "When she saw baby Jesus, she thanked God.",
      "Anna told others about the child who would rescue his people.",
      "God keeps his promises, and his people give thanks.",
    ],
  },
  {
    slug: "johnb", name: "John the Baptist", group: "jesus",
    scenes: ["river", "prepare", "jesus"],
    sceneNames: { river: "At the river", prepare: "Prepare the way", jesus: "John and Jesus" },
    facts: [
      "John told people to turn back to God, because the King was coming.",
      "John baptized people in the river as a sign of turning to God.",
      "When Jesus came, John said, Look, the Lamb of God.",
      "At Jesus' baptism the Father said Jesus is his Son. Jesus is God's Son forever.",
    ],
  },
  {
    slug: "jesus", name: "Jesus", group: "jesus",
    scenes: ["children", "storm", "risen"],
    sceneNames: { children: "Children can come", storm: "Wind and waves", risen: "Jesus rose" },
    facts: [
      "Jesus is God's Son forever. He came to earth and was born, just as God promised.",
      "Jesus never sinned. He always obeyed his Father.",
      "Jesus died on the cross to take our sin, while we were still sinners. Then he rose. He is alive.",
      "Jesus is the Rescuer who can bring me to the greatest treasure in the world.",
    ],
  },
  {
    slug: "peter", name: "Peter", group: "jesus",
    scenes: ["fish", "water", "follow"],
    sceneNames: { fish: "Fishing", water: "On the water", follow: "Follow Jesus" },
    facts: [
      "Peter was a fisherman. Jesus said, Follow me, and Peter followed.",
      "Peter stepped onto the water toward Jesus, and Jesus held him when he was afraid.",
      "Peter failed and ran away, but Jesus forgave him and restored him.",
      "Jesus is the Rescuer. Peter learned to trust him.",
    ],
  },
  {
    slug: "andrew", name: "Andrew", group: "jesus",
    scenes: ["nets", "brother", "jesus"],
    sceneNames: { nets: "The nets", brother: "Andrew and Peter", jesus: "Andrew found Jesus" },
    facts: [
      "Andrew was Peter's brother. They were fishermen.",
      "Andrew met Jesus and then brought his brother Peter to him.",
      "Andrew wanted others to meet Jesus too.",
      "Jesus sends his people to tell his good news.",
    ],
  },
  {
    slug: "magdalene", name: "Mary Magdalene", group: "jesus",
    scenes: ["tomb", "risen", "tell"],
    sceneNames: { tomb: "The empty tomb", risen: "Jesus is alive", tell: "She told the news" },
    facts: [
      "Mary Magdalene followed Jesus. He had been kind to her.",
      "She went to the tomb and found it empty. Jesus had risen.",
      "Jesus spoke her name, and she knew he was alive.",
      "She told the others, I have seen the Lord.",
    ],
  },
  {
    slug: "martha", name: "Martha", group: "jesus",
    scenes: ["serve", "listen", "hope"],
    sceneNames: { serve: "Martha served", listen: "With Jesus", hope: "Martha's hope" },
    facts: [
      "Martha welcomed Jesus into her home and worked hard to serve.",
      "Jesus loved Martha, and he taught her to sit and listen too.",
      "When her brother died, Jesus said, I am the resurrection and the life.",
      "Jesus rose, and he gives life to everyone who trusts him.",
    ],
  },
  {
    slug: "maryb", name: "Mary of Bethany", group: "jesus",
    scenes: ["feet", "listen", "sisters"],
    sceneNames: { feet: "At Jesus' feet", listen: "Mary listened", sisters: "Mary and Martha" },
    facts: [
      "Mary of Bethany sat at Jesus' feet and listened to his words.",
      "Jesus said she had chosen what is good.",
      "Mary loved Jesus and honored him.",
      "We listen to Jesus because he is the Lord.",
    ],
  },
  {
    slug: "zacchaeus", name: "Zacchaeus", group: "jesus",
    scenes: ["tree", "jesus", "home"],
    sceneNames: { tree: "Up in the tree", jesus: "Jesus called him", home: "Jesus came home" },
    facts: [
      "Zacchaeus was short, so he climbed a tree to see Jesus.",
      "Jesus looked up and said, Zacchaeus, come down. I must stay at your house.",
      "Zacchaeus was glad. He turned from his sin and made things right.",
      "Jesus said he came to seek and save the lost.",
    ],
  },
  {
    slug: "bartimaeus", name: "Bartimaeus", group: "jesus",
    scenes: ["road", "call", "see"],
    sceneNames: { road: "By the road", call: "He called to Jesus", see: "He could see" },
    facts: [
      "Bartimaeus could not see. He sat by the road and called out to Jesus.",
      "People told him to be quiet, but he called even louder.",
      "Jesus stopped and healed him. Bartimaeus could see.",
      "Jesus cares, and he hears when people call to him.",
    ],
  },
  {
    slug: "paul", name: "Paul", group: "church",
    scenes: ["light", "ship", "tell"],
    sceneNames: { light: "A bright light", ship: "On a ship", tell: "Paul told the news" },
    facts: [
      "Paul once hurt Jesus' people. Then Jesus met him in a bright light.",
      "Jesus changed Paul. Paul trusted the Rescuer.",
      "Paul traveled and told the good news that Jesus died and rose.",
      "God saves everyone who trusts Jesus. We cannot earn it.",
    ],
  },
  {
    slug: "lydia", name: "Lydia", group: "church",
    scenes: ["river", "listen", "home"],
    sceneNames: { river: "By the river", listen: "Lydia listened", home: "Lydia's home" },
    facts: [
      "Lydia sold purple cloth. She met Paul and his friends by a river.",
      "The Lord opened Lydia's heart to listen to the good news.",
      "Lydia trusted Jesus and was baptized.",
      "She opened her home to Jesus' people. God saves, and his people help each other.",
    ],
  },
  {
    slug: "timothy", name: "Timothy", group: "church",
    scenes: ["word", "grandma", "paul"],
    sceneNames: { word: "God's Word", grandma: "Timothy's family", paul: "Timothy and Paul" },
    facts: [
      "Timothy learned the Bible from his grandmother and his mother.",
      "The Bible is God speaking, and it is true.",
      "Paul loved Timothy like a son and taught him to follow Jesus.",
      "Children can know God's Word and trust Jesus too.",
    ],
  },
  {
    slug: "dorcas", name: "Dorcas", group: "church",
    scenes: ["sew", "help", "risen"],
    sceneNames: { sew: "Dorcas sewed", help: "She helped", risen: "God raised her" },
    facts: [
      "Dorcas, also called Tabitha, made clothes and helped people in need.",
      "She loved others because God had loved her first.",
      "When Dorcas died, Peter prayed, and God raised her up.",
      "Jesus' people care for others. Love does not buy God's love.",
    ],
  },
];

const SPEAKER_SVG =
  '<svg class="speaker-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
  '<path fill="currentColor" d="M3 9v6h4l5 4V5L7 9H3z"/>' +
  '<path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M16 8.5a5 5 0 0 1 0 7M18.8 6a9 9 0 0 1 0 12"/>' +
  "</svg>";

const fieldEl = document.getElementById("field");
const cheerEl = document.getElementById("cheer");
const spokenEl = document.getElementById("spoken");
const progressEl = document.getElementById("progress");
const caughtListEl = document.getElementById("caught-list");
const soundBtn = document.getElementById("sound-toggle");
const resetBtn = document.getElementById("reset-btn");

const field = [];
const spotted = [];
const slotButtons = [];
let locked = false;
let soundOn = loadSound();
let factIndex = 0;

function loadSpotted() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    const slugs = raw ? JSON.parse(raw) : [];
    return Array.isArray(slugs) ? slugs : [];
  } catch (err) {
    return [];
  }
}

function saveSpotted() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(spotted.map((p) => p.slug)));
  } catch (err) {
    /* storage may be unavailable */
  }
}

function loadSound() {
  try {
    return localStorage.getItem(SOUND_KEY) !== "off";
  } catch (err) {
    return true;
  }
}

function saveSound() {
  try {
    localStorage.setItem(SOUND_KEY, soundOn ? "on" : "off");
  } catch (err) {
    /* ignore */
  }
}

function randomInt(min, max) {
  return min + Math.floor(Math.random() * (max - min + 1));
}

function artUrl(person) {
  return `art/${person.slug}.svg?v=2`;
}

function sceneUrl(person, scene) {
  return `art/${person.slug}-${scene}.svg?v=2`;
}

function cancelSpeech() {
  if (window.Kids) window.Kids.sound.cancel();
  else if (window.speechSynthesis) window.speechSynthesis.cancel();
}

function speak(text) {
  if (!soundOn || !text) return;
  if (spokenEl) spokenEl.textContent = text;
  if (window.Kids) {
    window.Kids.sound.speak(text, { rate: 0.95, pitch: 1.0 });
    return;
  }
  if (!window.speechSynthesis) return;
  const u = new SpeechSynthesisUtterance(text);
  u.rate = 0.95;
  u.pitch = 1.0;
  window.speechSynthesis.speak(u);
}

function speakQueue(texts) {
  if (!soundOn) return;
  const list = (texts || []).filter(Boolean);
  if (!list.length) return;
  if (spokenEl) spokenEl.textContent = list[list.length - 1];
  if (window.Kids) {
    window.Kids.sound.speakQueue(list, { rate: 0.95, pitch: 1.0 });
    return;
  }
  cancelSpeech();
  list.forEach((t) => speak(t));
}

let audioCtx = null;

function getAudioCtx() {
  if (audioCtx) return audioCtx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  audioCtx = new AC();
  return audioCtx;
}

function playTone(freq, start, dur, gain, type) {
  const ctx = getAudioCtx();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = type || "sine";
  osc.frequency.value = freq;
  const t0 = ctx.currentTime + start;
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(gain, t0 + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g);
  g.connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.03);
}

function playChime(kind) {
  if (!soundOn) return;
  const ctx = getAudioCtx();
  if (!ctx) return;
  if (ctx.state === "suspended") ctx.resume();
  if (kind === "complete") {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => playTone(f, i * 0.14, 0.5, 0.18, "triangle"));
  } else if (kind === "new") {
    [659.25, 830.61, 987.77].forEach((f, i) => playTone(f, i * 0.1, 0.35, 0.16, "triangle"));
  } else {
    [587.33, 880].forEach((f, i) => playTone(f, i * 0.09, 0.26, 0.13, "sine"));
  }
}

function burstAt(x, y, big) {
  const layer = document.createElement("div");
  layer.className = "burst";
  layer.style.left = `${x}px`;
  layer.style.top = `${y}px`;
  const n = big ? 22 : 12;
  for (let i = 0; i < n; i += 1) {
    const dot = document.createElement("span");
    dot.className = "burst-dot";
    const angle = (Math.PI * 2 * i) / n + Math.random() * 0.6;
    const dist = (big ? 90 : 60) + Math.random() * (big ? 80 : 40);
    dot.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
    dot.style.setProperty("--dy", `${Math.sin(angle) * dist - 20}px`);
    dot.style.background = BURST_COLORS[i % BURST_COLORS.length];
    layer.appendChild(dot);
  }
  document.body.appendChild(layer);
  window.setTimeout(() => layer.remove(), 1100);
}

function celebrateAll() {
  cheerEl.textContent = "WOW! You found ALL the Bible friends! Jesus is the Rescuer!";
  playChime("complete");
  speak("Wow! You found all the Bible friends! Jesus is the Rescuer!");
  const w = window.innerWidth;
  const h = window.innerHeight;
  for (let i = 0; i < 5; i += 1) {
    window.setTimeout(() => burstAt(Math.random() * w, h * 0.1 + Math.random() * h * 0.5, true), i * 180);
  }
}

function cardNotes(person) {
  return CARD_NOTES[person.slug] || null;
}

function noteLines(person) {
  const notes = cardNotes(person);
  if (!notes) return [];
  return [notes.when, notes.where, `This story is in ${notes.passage}.`];
}

function sceneNotes(person, scene) {
  const notes = cardNotes(person);
  return notes && notes.scenes ? notes.scenes[scene] : null;
}

function speakAll(person) {
  const lines = [person.name, `This is from ${GROUPS[person.group].name}.`];
  person.facts.forEach((f) => lines.push(f));
  noteLines(person).forEach((f) => lines.push(f));
  speakQueue(lines);
}

function makeSayButton(label, onSay) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "say-btn";
  btn.setAttribute("aria-label", label);
  btn.innerHTML = SPEAKER_SVG;
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    onSay();
  });
  return btn;
}

function setGroupRow(row, person) {
  const group = GROUPS[person.group];
  row.querySelector(".group-dot").style.background = group.color;
  row.querySelector(".group-name").textContent = group.name;
}

function makeGroupRow() {
  const row = document.createElement("span");
  row.className = "group-row";
  const dot = document.createElement("span");
  dot.className = "group-dot";
  dot.setAttribute("aria-hidden", "true");
  const name = document.createElement("span");
  name.className = "group-name";
  row.append(dot, name);
  return row;
}

function makeArt(person, eager) {
  const wrap = document.createElement("span");
  wrap.className = "person-art";
  const img = document.createElement("img");
  img.src = artUrl(person);
  img.alt = person.name;
  img.loading = eager ? "eager" : "lazy";
  img.draggable = false;
  wrap.appendChild(img);
  return wrap;
}

function pickSpawn(excludeSlugs) {
  const pool = PEOPLE.filter((p) => !excludeSlugs.includes(p.slug));
  const source = pool.length ? pool : PEOPLE;
  return source[randomInt(0, source.length - 1)];
}

function updateProgress() {
  progressEl.textContent = `Found ${spotted.length} of ${PEOPLE.length} Bible friends`;
}

function fillCard(btn, person, index) {
  btn.dataset.index = String(index);
  btn.classList.remove("spotting");
  btn.setAttribute("aria-label", `Spot ${person.name}`);
  btn.querySelector(".person-art img").src = artUrl(person);
  btn.querySelector(".person-art img").alt = person.name;
  btn.querySelector(".person-name").textContent = person.name;
  setGroupRow(btn.querySelector(".group-row"), person);
}

function makeFieldCard(index) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "person-card";
  const name = document.createElement("span");
  name.className = "person-name";
  const splash = document.createElement("span");
  splash.className = "splash";
  splash.setAttribute("aria-hidden", "true");
  btn.append(makeArt(field[index], true), name, makeGroupRow(), splash);
  btn.addEventListener("click", () => onSpot(Number(btn.dataset.index)));
  fillCard(btn, field[index], index);
  return btn;
}

function renderSpotted() {
  caughtListEl.replaceChildren();
  if (!spotted.length) {
    const empty = document.createElement("p");
    empty.className = "caught-empty";
    empty.textContent = "No Bible friends yet — tap one above!";
    caughtListEl.appendChild(empty);
    return;
  }
  spotted.forEach((person) => {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "caught-card";
    btn.setAttribute("aria-label", `Open the card for ${person.name}`);
    const name = document.createElement("span");
    name.className = "caught-name";
    name.textContent = person.name;
    const hint = document.createElement("span");
    hint.className = "tap-hint";
    hint.textContent = "Tap for stories";
    const row = makeGroupRow();
    setGroupRow(row, person);
    btn.append(makeArt(person, false), name, row, hint);
    btn.addEventListener("click", () => openInfo(person));
    li.appendChild(btn);
    caughtListEl.appendChild(li);
  });
}

function addToSpotted(person) {
  if (spotted.some((p) => p.slug === person.slug)) return;
  spotted.push(person);
  saveSpotted();
  renderSpotted();
  updateProgress();
}

function onSpot(index) {
  if (locked) return;
  const person = field[index];
  if (!person) return;
  locked = true;
  const btn = slotButtons[index];
  btn.classList.add("spotting");
  const isNew = !spotted.some((p) => p.slug === person.slug);
  const completes = isNew && spotted.length + 1 === PEOPLE.length;
  const rect = btn.getBoundingClientRect();
  burstAt(rect.left + rect.width / 2, rect.top + rect.height / 2, isNew);
  addToSpotted(person);
  if (completes) {
    celebrateAll();
  } else {
    cheerEl.textContent = isNew ? `New! You found ${person.name}!` : `You found ${person.name}!`;
    playChime(isNew ? "new" : "spot");
    speakQueue([person.name, person.facts[0]]);
  }
  window.setTimeout(() => {
    field[index] = pickSpawn(field.map((p) => p.slug));
    fillCard(btn, field[index], index);
    locked = false;
  }, SPOT_MS);
}

let modalEls = null;
let currentSlug = null;
let lastFocused = null;
let currentPerson = null;

function buildModal() {
  const overlay = document.createElement("div");
  overlay.className = "modal";
  overlay.hidden = true;
  overlay.innerHTML = `
    <div class="modal-backdrop" data-close></div>
    <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="modal-name">
      <button class="modal-close" type="button" data-close aria-label="Close card">&times;</button>
      <div class="modal-hero"><img class="modal-img" alt="" draggable="false" /></div>
      <div class="modal-title-row">
        <h2 class="modal-name" id="modal-name"></h2>
        <button class="say-btn modal-name-say" type="button" aria-label="Hear the name">${SPEAKER_SVG}</button>
      </div>
      <p class="modal-group"><span class="group-dot" aria-hidden="true"></span><span class="group-name"></span></p>
      <button class="modal-hear" type="button">${SPEAKER_SVG}<span>Hear everything</span></button>
      <button class="modal-fact" type="button">${SPEAKER_SVG}<span>Hear a fact</span></button>
      <div class="modal-section">
        <h3>When and where</h3>
        <ul class="fact-list note-list"></ul>
      </div>
      <div class="modal-section">
        <h3>Scenes and events</h3>
        <div class="gallery"></div>
      </div>
      <div class="modal-section">
        <h3>Stories to hear</h3>
        <ul class="fact-list story-list"></ul>
      </div>
    </div>`;
  document.body.appendChild(overlay);

  const lightbox = document.createElement("div");
  lightbox.className = "lightbox";
  lightbox.hidden = true;
  lightbox.innerHTML = `
    <div class="lightbox-backdrop" data-lb-close></div>
    <div class="lightbox-inner">
      <button class="lightbox-close" type="button" data-lb-close aria-label="Close picture">&times;</button>
      <img class="lightbox-img" alt="" draggable="false" />
      <p class="lightbox-credit"></p>
      <ul class="fact-list lightbox-facts"></ul>
    </div>`;
  document.body.appendChild(lightbox);

  modalEls = {
    overlay,
    card: overlay.querySelector(".modal-card"),
    close: overlay.querySelector(".modal-close"),
    img: overlay.querySelector(".modal-img"),
    name: overlay.querySelector(".modal-name"),
    nameSay: overlay.querySelector(".modal-name-say"),
    groupDot: overlay.querySelector(".modal-group .group-dot"),
    groupName: overlay.querySelector(".modal-group .group-name"),
    hear: overlay.querySelector(".modal-hear"),
    factBtn: overlay.querySelector(".modal-fact"),
    facts: overlay.querySelector(".story-list"),
    notes: overlay.querySelector(".note-list"),
    gallery: overlay.querySelector(".gallery"),
    lightbox,
    lightImg: lightbox.querySelector(".lightbox-img"),
    lightCredit: lightbox.querySelector(".lightbox-credit"),
    lightFacts: lightbox.querySelector(".lightbox-facts"),
    lightClose: lightbox.querySelector(".lightbox-close"),
  };

  overlay.addEventListener("click", (e) => {
    if (e.target.hasAttribute("data-close")) closeInfo();
  });
  lightbox.addEventListener("click", (e) => {
    if (e.target.hasAttribute("data-lb-close")) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || !modalEls) return;
    if (!modalEls.lightbox.hidden) closeLightbox();
    else if (!modalEls.overlay.hidden) closeInfo();
  });
}

function addFactRow(list, text, onSay) {
  const li = document.createElement("li");
  li.className = "fact-item";
  li.append(makeSayButton("Hear this fact", onSay));
  const span = document.createElement("span");
  span.className = "fact-text";
  span.textContent = text;
  li.append(span);
  li.addEventListener("click", onSay);
  list.append(li);
  return li;
}

function fillFacts(person) {
  modalEls.facts.replaceChildren();
  person.facts.forEach((fact, i) => {
    const li = addFactRow(modalEls.facts, fact, () => speakFact(person, i));
    li.dataset.index = String(i);
  });
}

function fillNotes(person) {
  modalEls.notes.replaceChildren();
  noteLines(person).forEach((line) => {
    addFactRow(modalEls.notes, line, () => speak(line));
  });
}

function highlightFact(index) {
  if (!modalEls) return;
  modalEls.facts.querySelectorAll(".fact-item").forEach((el) => {
    el.classList.toggle("is-current", Number(el.dataset.index) === index);
  });
}

function speakFact(person, index) {
  factIndex = index;
  highlightFact(index);
  speak(person.facts[index]);
}

function cycleFact(person) {
  factIndex = (factIndex + 1) % person.facts.length;
  speakFact(person, factIndex);
}

function renderGallery(person) {
  modalEls.gallery.replaceChildren();
  person.scenes.forEach((scene) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "gallery-item";
    const label = person.sceneNames[scene] || scene;
    btn.setAttribute("aria-label", `See ${label}`);
    const img = document.createElement("img");
    img.src = sceneUrl(person, scene);
    img.alt = label;
    img.loading = "lazy";
    const cap = document.createElement("span");
    cap.className = "gallery-credit";
    cap.textContent = label;
    btn.append(img, cap);
    btn.addEventListener("click", () => {
      openLightbox(sceneUrl(person, scene), label, person, scene);
    });
    modalEls.gallery.appendChild(btn);
  });
}

function openLightbox(src, label, person, scene) {
  modalEls.lightImg.src = src;
  modalEls.lightImg.alt = `${label} with ${person.name}`;
  modalEls.lightCredit.textContent = label;
  modalEls.lightFacts.replaceChildren();
  const notes = sceneNotes(person, scene);
  const spoken = [label];
  if (notes) {
    const lines = [notes.where, `This picture is in ${notes.passage}.`].concat(notes.lines || []);
    lines.forEach((line) => {
      addFactRow(modalEls.lightFacts, line, () => speak(line));
      spoken.push(line);
    });
  }
  modalEls.lightbox.hidden = false;
  modalEls.lightClose.focus();
  speakQueue(spoken);
}

function closeLightbox() {
  if (!modalEls || modalEls.lightbox.hidden) return;
  modalEls.lightbox.hidden = true;
  modalEls.lightImg.removeAttribute("src");
  modalEls.close.focus();
}

function openInfo(person) {
  if (!modalEls) buildModal();
  currentSlug = person.slug;
  currentPerson = person;
  lastFocused = document.activeElement;
  factIndex = -1;
  modalEls.img.src = artUrl(person);
  modalEls.img.alt = person.name;
  modalEls.img.onclick = () => cycleFact(person);
  modalEls.name.textContent = person.name;
  modalEls.nameSay.onclick = () => speak(person.name);
  modalEls.groupDot.style.background = GROUPS[person.group].color;
  modalEls.groupName.textContent = GROUPS[person.group].name;
  modalEls.hear.onclick = () => speakAll(person);
  modalEls.factBtn.onclick = () => cycleFact(person);
  fillFacts(person);
  fillNotes(person);
  renderGallery(person);
  modalEls.overlay.hidden = false;
  document.body.classList.add("modal-open");
  modalEls.card.scrollTop = 0;
  modalEls.close.focus();
  speakQueue([person.name, person.facts[0]].concat(noteLines(person)));
  factIndex = 0;
  highlightFact(0);
}

function closeInfo() {
  if (!modalEls || modalEls.overlay.hidden) return;
  cancelSpeech();
  closeLightbox();
  modalEls.overlay.hidden = true;
  document.body.classList.remove("modal-open");
  currentSlug = null;
  currentPerson = null;
  if (lastFocused && lastFocused.focus) lastFocused.focus();
}

function renderSound() {
  soundBtn.setAttribute("aria-pressed", String(soundOn));
  soundBtn.classList.toggle("is-off", !soundOn);
  soundBtn.innerHTML = `${SPEAKER_SVG}<span class="sound-label">${soundOn ? "Sound on" : "Sound off"}</span>`;
}

const HOW_TO_TEXT = "Tap a Bible friend to find them. Tap a friend in your book to hear stories and see pictures.";

function initReadToMe() {
  if (!window.Kids) return;
  const bar = document.getElementById("kids-topbar");
  if (bar) {
    bar.appendChild(window.Kids.homeButton("../"));
    const spacer = document.createElement("span");
    spacer.className = "kids-topbar-spacer";
    bar.appendChild(spacer);
    bar.appendChild(window.Kids.fullscreenButton());
  }
  const label = document.getElementById("how-to");
  if (label) {
    const ear = window.Kids.hearButton(HOW_TO_TEXT, { ariaLabel: "Hear how to play" });
    label.appendChild(ear);
  }
  window.Kids.speakInstructionOnce(HOW_TO_TEXT);
}

function initControls() {
  initReadToMe();
  if (window.Kids) {
    soundOn = window.Kids.sound.enabled;
    window.Kids.sound.onChange((on) => {
      soundOn = on;
      renderSound();
    });
  }
  renderSound();
  soundBtn.addEventListener("click", () => {
    soundOn = !soundOn;
    if (window.Kids) window.Kids.sound.set(soundOn);
    else saveSound();
    if (soundOn) playChime("spot");
    else cancelSpeech();
    renderSound();
  });
  resetBtn.addEventListener("click", () => {
    if (!spotted.length) return;
    if (!window.confirm("Start over and clear your Bible friend book?")) return;
    spotted.length = 0;
    saveSpotted();
    renderSpotted();
    updateProgress();
    cheerEl.textContent = "Book cleared — go find some Bible friends!";
  });
}

function restoreSpotted() {
  const bySlug = new Map(PEOPLE.map((p) => [p.slug, p]));
  loadSpotted().forEach((slug) => {
    const person = bySlug.get(slug);
    if (person && !spotted.includes(person)) spotted.push(person);
  });
}

function start() {
  restoreSpotted();
  const exclude = [];
  for (let i = 0; i < FIELD_SIZE; i += 1) {
    const person = pickSpawn(exclude);
    exclude.push(person.slug);
    field.push(person);
    const btn = makeFieldCard(i);
    slotButtons.push(btn);
    fieldEl.appendChild(btn);
  }
  initControls();
  renderSpotted();
  updateProgress();
}

start();
