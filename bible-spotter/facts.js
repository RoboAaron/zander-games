// Kid facts for each card and scene picture.
// Times are simple eras. Places and passages are only named when Scripture names them.
// Lines are original kid sentences, not copied Bible text.
const CARD_NOTES = {
  adam: {
    when: "A long time ago, at the beginning, when God made the world.",
    where: "In the garden God planted in Eden.",
    passage: "Genesis chapter 1 and Genesis chapter 2",
    scenes: {
      garden: { where: "The garden in Eden", passage: "Genesis chapter 2", lines: ["God planted a garden and put Adam there to care for it."] },
      animals: { where: "The garden", passage: "Genesis chapter 2", lines: ["God brought the animals to Adam, and Adam gave them names."] },
      rest: { where: "The world God made", passage: "Genesis chapter 2", lines: ["God finished his good work and rested on the seventh day."] },
    },
  },
  eve: {
    when: "A long time ago, at the beginning, when God made the world.",
    where: "In the garden God planted in Eden.",
    passage: "Genesis chapter 2 and Genesis chapter 3",
    scenes: {
      garden: { where: "The garden in Eden", passage: "Genesis chapter 2", lines: ["Eve lived with Adam in the garden God made."] },
      helper: { where: "The garden", passage: "Genesis chapter 2", lines: ["God made Eve as a helper fit for Adam."] },
      image: { where: "The world God made", passage: "Genesis chapter 1", lines: ["God made people in his image, male and female."] },
    },
  },
  noah: {
    when: "A long time ago, in the time of the flood.",
    where: "On the ark. Later the ark rested on the mountains of Ararat.",
    passage: "Genesis chapter 6 through Genesis chapter 9",
    scenes: {
      ark: { where: "The ark", passage: "Genesis chapter 6", lines: ["God told Noah to build an ark, and Noah obeyed."] },
      animals: { where: "The ark", passage: "Genesis chapter 7", lines: ["The animals came in, and God shut them in."] },
      rainbow: { where: "After the flood", passage: "Genesis chapter 9", lines: ["God set a rainbow in the sky as a sign of his promise."] },
    },
  },
  abraham: {
    when: "A long time ago, when God called Abraham.",
    where: "God called him to leave his land and go to Canaan.",
    passage: "Genesis chapter 12 and Genesis chapter 15",
    scenes: {
      stars: { where: "Under the night sky", passage: "Genesis chapter 15", lines: ["God told Abraham to look at the stars. His family would be many."] },
      journey: { where: "On the way to Canaan", passage: "Genesis chapter 12", lines: ["Abraham went, just as the Lord had told him."] },
      promise: { where: "The land God promised", passage: "Genesis chapter 12", lines: ["God promised to bless every people through Abraham's family."] },
    },
  },
  sarah: {
    when: "A long time ago, in Abraham's family.",
    where: "By the tent, in the land God promised.",
    passage: "Genesis chapter 18 and Genesis chapter 21",
    scenes: {
      tent: { where: "The tent", passage: "Genesis chapter 18", lines: ["The Lord came to Abraham and Sarah by the tent."] },
      laugh: { where: "By the tent", passage: "Genesis chapter 18", lines: ["Sarah laughed, because she was old. Nothing is too hard for the Lord."] },
      son: { where: "Abraham and Sarah's home", passage: "Genesis chapter 21", lines: ["God kept his promise. Sarah had a son named Isaac."] },
    },
  },
  isaac: {
    when: "A long time ago, in Abraham's family.",
    where: "In the land God promised. Isaac later lived at Beersheba.",
    passage: "Genesis chapter 21, Genesis chapter 22, and Genesis chapter 26",
    scenes: {
      well: { where: "Beersheba", passage: "Genesis chapter 26", lines: ["Isaac dug wells, and God blessed him at Beersheba."] },
      blessing: { where: "The land God promised", passage: "Genesis chapter 26", lines: ["God told Isaac, I am with you, and I will bless you."] },
      family: { where: "Abraham's family", passage: "Genesis chapter 21", lines: ["Isaac was the son God promised to Abraham and Sarah."] },
    },
  },
  rebekah: {
    when: "A long time ago, when God led Isaac's family.",
    where: "At a well outside the city of Nahor.",
    passage: "Genesis chapter 24",
    scenes: {
      well: { where: "The well", passage: "Genesis chapter 24", lines: ["Rebekah came to the well with her jar."] },
      water: { where: "The well", passage: "Genesis chapter 24", lines: ["Rebekah gave water to the traveler and to his camels."] },
      kindness: { where: "The well", passage: "Genesis chapter 24", lines: ["God led Abraham's servant to Rebekah."] },
    },
  },
  jacob: {
    when: "A long time ago, in Abraham's family.",
    where: "Jacob dreamed at Bethel. Later God blessed him and named him Israel.",
    passage: "Genesis chapter 28 and Genesis chapter 32",
    scenes: {
      ladder: { where: "Bethel", passage: "Genesis chapter 28", lines: ["Jacob dreamed of a stairway to heaven, and God said, I am with you."] },
      wrestle: { where: "The place Jacob named Peniel", passage: "Genesis chapter 32", lines: ["Jacob wrestled until morning, and God blessed him."] },
      family: { where: "Jacob's family", passage: "Genesis chapter 35", lines: ["God kept his promise to Jacob's family."] },
    },
  },
  joseph: {
    when: "A long time ago, in Jacob's family.",
    where: "Joseph was taken to Egypt, and God made him a leader there.",
    passage: "Genesis chapter 37, Genesis chapter 41, and Genesis chapter 50",
    scenes: {
      coat: { where: "Jacob's home", passage: "Genesis chapter 37", lines: ["Jacob gave Joseph a special robe, and his brothers were jealous."] },
      egypt: { where: "Egypt", passage: "Genesis chapter 41", lines: ["God made Joseph a leader in Egypt, and there was food in the famine."] },
      forgive: { where: "Egypt", passage: "Genesis chapter 50", lines: ["Joseph forgave his brothers. God used the hard years to save many lives."] },
    },
  },
  moses: {
    when: "A long time ago, when God's people were slaves in Egypt.",
    where: "Egypt, the wilderness, and the sea God opened.",
    passage: "Exodus chapter 2, Exodus chapter 3, and Exodus chapter 14",
    scenes: {
      basket: { where: "The river in Egypt", passage: "Exodus chapter 2", lines: ["Baby Moses was hidden in a basket on the river, and God kept him safe."] },
      bush: { where: "The wilderness, at Horeb", passage: "Exodus chapter 3", lines: ["God spoke to Moses from a bush that burned and did not burn up."] },
      sea: { where: "The sea God opened", passage: "Exodus chapter 14", lines: ["God opened the sea and led his people through on dry ground."] },
    },
  },
  miriam: {
    when: "A long time ago, when God rescued his people from Egypt.",
    where: "By the river in Egypt, and by the sea.",
    passage: "Exodus chapter 2 and Exodus chapter 15",
    scenes: {
      watch: { where: "The river", passage: "Exodus chapter 2", lines: ["Miriam watched the basket to see what would happen to her baby brother."] },
      song: { where: "After God opened the sea", passage: "Exodus chapter 15", lines: ["Miriam sang and praised God, because he had saved his people."] },
      sister: { where: "Moses' family", passage: "Exodus chapter 15", lines: ["Miriam was Moses' sister, and God used her to help."] },
    },
  },
  aaron: {
    when: "A long time ago, when God led his people out of Egypt.",
    where: "Egypt and the wilderness.",
    passage: "Exodus chapter 4 and Exodus chapter 28",
    scenes: {
      helper: { where: "On the way to Egypt", passage: "Exodus chapter 4", lines: ["God sent Aaron to help Moses speak."] },
      priest: { where: "With God's people", passage: "Exodus chapter 28", lines: ["Aaron was the priest who served God for the people."] },
      speak: { where: "Before Pharaoh", passage: "Exodus chapter 7", lines: ["Aaron spoke the words God gave, because Moses said he could not speak well."] },
    },
  },
  joshua: {
    when: "A long time ago, after Moses, when Joshua led God's people.",
    where: "Jericho, in the land God promised.",
    passage: "Joshua chapter 1 and Joshua chapter 6",
    scenes: {
      walls: { where: "Jericho", passage: "Joshua chapter 6", lines: ["The people shouted, and the walls of Jericho fell. God won the battle."] },
      lead: { where: "The land God promised", passage: "Joshua chapter 1", lines: ["God told Joshua to be strong and brave, because God was with him."] },
      promise: { where: "The land God promised", passage: "Joshua chapter 1", lines: ["God kept his promise and went with his people."] },
    },
  },
  rahab: {
    when: "A long time ago, when Joshua led God's people.",
    where: "Jericho.",
    passage: "Joshua chapter 2 and Joshua chapter 6",
    scenes: {
      window: { where: "Rahab's house on the wall in Jericho", passage: "Joshua chapter 2", lines: ["Rahab hid the spies and let them down by a rope through the window."] },
      trust: { where: "Jericho", passage: "Joshua chapter 2", lines: ["Rahab trusted the God of Israel."] },
      family: { where: "Jericho", passage: "Joshua chapter 6", lines: ["God saved Rahab and her family when the walls fell."] },
    },
  },
  deborah: {
    when: "A long time ago, in the time of the judges.",
    where: "Under her palm, between Ramah and Bethel.",
    passage: "Judges chapter 4",
    scenes: {
      palm: { where: "Deborah's palm", passage: "Judges chapter 4", lines: ["People came to Deborah under the palm, and she judged Israel."] },
      wise: { where: "Israel", passage: "Judges chapter 4", lines: ["Deborah was a wise leader, and God spoke through her."] },
      lead: { where: "Israel", passage: "Judges chapter 4", lines: ["Deborah led with courage when God's people needed help."] },
    },
  },
  gideon: {
    when: "A long time ago, in the time of the judges.",
    where: "In Israel. The Bible does not name one town for every part of this story.",
    passage: "Judges chapter 6 and Judges chapter 7",
    scenes: {
      fleece: { where: "The threshing floor", passage: "Judges chapter 6", lines: ["Gideon asked God for a sign with a fleece, and God was patient with him."] },
      angel: { where: "Ophrah", passage: "Judges chapter 6", lines: ["The angel of the Lord came to Gideon and said, The Lord is with you."] },
      trumpets: { where: "The camp", passage: "Judges chapter 7", lines: ["Gideon's men blew trumpets and held lamps, and God won."] },
    },
  },
  ruth: {
    when: "A long time ago, in the days when the judges ruled.",
    where: "Ruth came from Moab to Bethlehem.",
    passage: "Ruth chapter 1 and Ruth chapter 2",
    scenes: {
      glean: { where: "The fields near Bethlehem", passage: "Ruth chapter 2", lines: ["Ruth gathered leftover grain to care for Naomi."] },
      loyal: { where: "On the road to Bethlehem", passage: "Ruth chapter 1", lines: ["Ruth stayed with Naomi and said Naomi's God would be her God."] },
      family: { where: "Bethlehem", passage: "Ruth chapter 4", lines: ["God gave Ruth a family, and she became a mother in Israel."] },
    },
  },
  samuel: {
    when: "A long time ago, when Samuel was a boy, before David was king.",
    where: "At the Lord's house in Shiloh.",
    passage: "1 Samuel chapter 3 and 1 Samuel chapter 16",
    scenes: {
      called: { where: "Shiloh", passage: "1 Samuel chapter 3", lines: ["God called Samuel by name in the night."] },
      listen: { where: "Shiloh", passage: "1 Samuel chapter 3", lines: ["Samuel said, Speak, for your servant is listening."] },
      anoint: { where: "Bethlehem", passage: "1 Samuel chapter 16", lines: ["Samuel anointed David, because God looks at the heart."] },
    },
  },
  david: {
    when: "A long time ago, when Israel had kings.",
    where: "David was from Bethlehem. He faced the giant in the Valley of Elah.",
    passage: "1 Samuel chapter 16 and 1 Samuel chapter 17",
    scenes: {
      sheep: { where: "The fields near Bethlehem", passage: "1 Samuel chapter 16", lines: ["David cared for his father's sheep."] },
      harp: { where: "King Saul's house", passage: "1 Samuel chapter 16", lines: ["David played the harp, and the music helped Saul."] },
      giant: { where: "The Valley of Elah", passage: "1 Samuel chapter 17", lines: ["David trusted God, and God helped him when the giant came."] },
    },
  },
  jonathan: {
    when: "A long time ago, when Saul was king and David was young.",
    where: "In Israel.",
    passage: "1 Samuel chapter 18 and 1 Samuel chapter 20",
    scenes: {
      friend: { where: "Israel", passage: "1 Samuel chapter 18", lines: ["Jonathan loved David as he loved himself."] },
      loyal: { where: "Israel", passage: "1 Samuel chapter 20", lines: ["Jonathan warned David and helped keep him safe."] },
      gift: { where: "Israel", passage: "1 Samuel chapter 18", lines: ["Jonathan gave David his robe and his gear, because he loved him."] },
    },
  },
  solomon: {
    when: "A long time ago, when Solomon was king.",
    where: "Jerusalem. Solomon built the temple there.",
    passage: "1 Kings chapter 3 and 1 Kings chapter 6",
    scenes: {
      wisdom: { where: "Gibeon", passage: "1 Kings chapter 3", lines: ["Solomon asked God for wisdom to lead the people."] },
      temple: { where: "Jerusalem", passage: "1 Kings chapter 6", lines: ["Solomon built a temple so the people could worship God."] },
      pray: { where: "The temple in Jerusalem", passage: "1 Kings chapter 8", lines: ["Solomon prayed and asked God to hear his people."] },
    },
  },
  elijah: {
    when: "A long time ago, when Elijah was God's prophet.",
    where: "By the brook Cherith, on Mount Carmel, and at Horeb.",
    passage: "1 Kings chapter 17, 1 Kings chapter 18, and 1 Kings chapter 19",
    scenes: {
      ravens: { where: "The brook Cherith", passage: "1 Kings chapter 17", lines: ["God sent ravens to bring Elijah bread and meat."] },
      fire: { where: "Mount Carmel", passage: "1 Kings chapter 18", lines: ["God answered with fire, so the people would know he is God."] },
      whisper: { where: "Mount Horeb", passage: "1 Kings chapter 19", lines: ["God spoke to Elijah in a gentle whisper."] },
    },
  },
  elisha: {
    when: "A long time ago, after Elijah, when Elisha was God's prophet.",
    where: "In Israel. One of these stories happens at the Jordan River.",
    passage: "2 Kings chapter 2 and 2 Kings chapter 4",
    scenes: {
      oil: { where: "A home in Israel", passage: "2 Kings chapter 4", lines: ["God used Elisha to help a poor widow. The oil kept pouring until the jars were full."] },
      help: { where: "Israel", passage: "2 Kings chapter 4", lines: ["Elisha cared for people in need, because God cares."] },
      river: { where: "The Jordan River", passage: "2 Kings chapter 2", lines: ["Elisha crossed the Jordan, and God showed that he was with him."] },
    },
  },
  jonah: {
    when: "A long time ago. The Bible does not give the year.",
    where: "Jonah ran toward Tarshish. God sent him to Nineveh.",
    passage: "Jonah chapter 1, Jonah chapter 2, and Jonah chapter 3",
    scenes: {
      boat: { where: "The sea", passage: "Jonah chapter 1", lines: ["Jonah got on a boat to run away, and God sent a great storm."] },
      fish: { where: "Inside the big fish", passage: "Jonah chapter 1 and Jonah chapter 2", lines: ["Jonah was inside the fish three days and three nights, and he prayed."] },
      city: { where: "Nineveh", passage: "Jonah chapter 3", lines: ["Jonah went to Nineveh, and God showed mercy to that city."] },
    },
  },
  daniel: {
    when: "A long time ago, when God's people were far from home in Babylon.",
    where: "Babylon.",
    passage: "Daniel chapter 6",
    scenes: {
      pray: { where: "Daniel's room in Babylon", passage: "Daniel chapter 6", lines: ["Daniel prayed to God by his open window, as he always did."] },
      lions: { where: "The den of lions", passage: "Daniel chapter 6", lines: ["Daniel was put with the lions because he kept praying."] },
      angel: { where: "The den of lions", passage: "Daniel chapter 6", lines: ["God sent his angel and shut the lions' mouths."] },
    },
  },
  friends: {
    when: "A long time ago, when God's people were far from home in Babylon.",
    where: "Babylon.",
    passage: "Daniel chapter 3",
    scenes: {
      furnace: { where: "Babylon", passage: "Daniel chapter 3", lines: ["The three friends were thrown into a hot furnace."] },
      fourth: { where: "The furnace", passage: "Daniel chapter 3", lines: ["God was with them in the fire, and the fire did not hurt them."] },
      worship: { where: "Babylon", passage: "Daniel chapter 3", lines: ["They worshiped the one true God and would not bow to a pretend god."] },
    },
  },
  esther: {
    when: "A long time ago, when God's people lived under the king of Persia.",
    where: "Susa, the king's city.",
    passage: "Esther chapter 2 and Esther chapter 4",
    scenes: {
      queen: { where: "Susa", passage: "Esther chapter 2", lines: ["Esther became queen in the king's city."] },
      brave: { where: "Susa", passage: "Esther chapter 4", lines: ["Esther was brave and went to the king to speak for her people."] },
      people: { where: "Susa", passage: "Esther chapter 4", lines: ["God had placed Esther there for such a time as this."] },
    },
  },
  nehemiah: {
    when: "A long time ago, when Jerusalem's walls were broken.",
    where: "Jerusalem.",
    passage: "Nehemiah chapter 1 and Nehemiah chapter 2",
    scenes: {
      walls: { where: "Jerusalem", passage: "Nehemiah chapter 1", lines: ["Nehemiah heard that Jerusalem's walls were broken."] },
      pray: { where: "Before he went", passage: "Nehemiah chapter 1", lines: ["Nehemiah prayed, and God heard him."] },
      build: { where: "Jerusalem", passage: "Nehemiah chapter 2", lines: ["The people worked together, and God helped them rebuild the wall."] },
    },
  },
  isaiah: {
    when: "A long time ago, when Isaiah was God's prophet in Judah.",
    where: "Judah, including Jerusalem.",
    passage: "Isaiah chapter 1 and Isaiah chapter 9",
    scenes: {
      promise: { where: "Judah", passage: "Isaiah chapter 9", lines: ["God promised a child who would be called Wonderful Counselor and Mighty God."] },
      child: { where: "God's promise", passage: "Isaiah chapter 9", lines: ["Jesus is that promised child, God with us."] },
      scroll: { where: "Judah", passage: "Isaiah chapter 1", lines: ["Isaiah told the people God's words."] },
    },
  },
  mary: {
    when: "About two thousand years ago, when Jesus was born.",
    where: "Nazareth, and then Bethlehem.",
    passage: "Luke chapter 1 and Luke chapter 2",
    scenes: {
      angel: { where: "Nazareth", passage: "Luke chapter 1", lines: ["An angel told Mary that Jesus, God's Son, would be born."] },
      manger: { where: "Bethlehem", passage: "Luke chapter 2", lines: ["Jesus was born and laid in a manger, where the animals eat."] },
      song: { where: "With Elizabeth", passage: "Luke chapter 1", lines: ["Mary praised God. He is the Savior."] },
    },
  },
  josephm: {
    when: "About two thousand years ago, when Jesus was born.",
    where: "Nazareth, and then Bethlehem.",
    passage: "Matthew chapter 1 and Luke chapter 2",
    scenes: {
      dream: { where: "Joseph's home", passage: "Matthew chapter 1", lines: ["An angel told Joseph the baby is from the Holy Spirit, and Jesus will save his people."] },
      journey: { where: "The road to Bethlehem", passage: "Luke chapter 2", lines: ["Mary and Joseph went to Bethlehem, and God kept his promise."] },
      care: { where: "Bethlehem", passage: "Matthew chapter 1", lines: ["Joseph cared for Mary and for Jesus, the Rescuer."] },
    },
  },
  shepherds: {
    when: "About two thousand years ago, the night Jesus was born.",
    where: "The fields near Bethlehem.",
    passage: "Luke chapter 2",
    scenes: {
      night: { where: "The fields near Bethlehem", passage: "Luke chapter 2", lines: ["Shepherds were watching their sheep at night."] },
      angel: { where: "The fields", passage: "Luke chapter 2", lines: ["The angel said do not be afraid. The Rescuer is born."] },
      manger: { where: "Bethlehem", passage: "Luke chapter 2", lines: ["The shepherds hurried to see Jesus in the manger."] },
    },
  },
  wisemen: {
    when: "About two thousand years ago, after Jesus was born.",
    where: "The wise men came from the east to Bethlehem.",
    passage: "Matthew chapter 2",
    scenes: {
      star: { where: "On the journey", passage: "Matthew chapter 2", lines: ["Wise men saw Jesus' star and traveled a long way."] },
      gifts: { where: "The house where Jesus was", passage: "Matthew chapter 2", lines: ["They brought gifts of gold, frankincense, and myrrh."] },
      worship: { where: "Bethlehem", passage: "Matthew chapter 2", lines: ["They bowed down and worshiped Jesus."] },
    },
  },
  simeon: {
    when: "About two thousand years ago, when Jesus was a baby.",
    where: "The temple in Jerusalem.",
    passage: "Luke chapter 2",
    scenes: {
      temple: { where: "The temple", passage: "Luke chapter 2", lines: ["Simeon was waiting in Jerusalem for God to send the Rescuer."] },
      baby: { where: "The temple", passage: "Luke chapter 2", lines: ["Mary and Joseph brought baby Jesus, and Simeon held him."] },
      thanks: { where: "The temple", passage: "Luke chapter 2", lines: ["Simeon thanked God. He had seen the Savior."] },
    },
  },
  anna: {
    when: "About two thousand years ago, when Jesus was a baby.",
    where: "The temple in Jerusalem.",
    passage: "Luke chapter 2",
    scenes: {
      temple: { where: "The temple", passage: "Luke chapter 2", lines: ["Anna worshiped God in the temple."] },
      pray: { where: "The temple", passage: "Luke chapter 2", lines: ["Anna prayed and fasted, day and night."] },
      news: { where: "The temple", passage: "Luke chapter 2", lines: ["Anna thanked God and told others about the child."] },
    },
  },
  johnb: {
    when: "About two thousand years ago, when Jesus began his work.",
    where: "The wilderness and the Jordan River.",
    passage: "Matthew chapter 3 and John chapter 1",
    scenes: {
      river: { where: "The Jordan River", passage: "Matthew chapter 3", lines: ["John baptized people in the Jordan as a sign of turning to God."] },
      prepare: { where: "The wilderness", passage: "Matthew chapter 3", lines: ["John told people to get ready, because the King was coming."] },
      jesus: { where: "The Jordan", passage: "John chapter 1", lines: ["John said, Look, the Lamb of God."] },
    },
  },
  jesus: {
    when: "About two thousand years ago, when Jesus lived on earth.",
    where: "Jesus taught in Galilee and in Judea. He rose near Jerusalem.",
    passage: "Mark chapter 10, Mark chapter 4, and Luke chapter 24",
    scenes: {
      children: { where: "Where Jesus was teaching", passage: "Mark chapter 10", lines: ["Jesus said to let the children come to him."] },
      storm: { where: "On the sea", passage: "Mark chapter 4", lines: ["Jesus spoke to the wind and the waves, and they became still."] },
      risen: { where: "Near Jerusalem", passage: "Luke chapter 24", lines: ["Jesus rose. He is alive."] },
    },
  },
  peter: {
    when: "About two thousand years ago, when Jesus called his followers.",
    where: "By the Sea of Galilee.",
    passage: "Matthew chapter 4 and Matthew chapter 14",
    scenes: {
      fish: { where: "The Sea of Galilee", passage: "Matthew chapter 4", lines: ["Peter was a fisherman. Jesus said, Follow me."] },
      water: { where: "On the sea", passage: "Matthew chapter 14", lines: ["Peter stepped onto the water, and Jesus held him when he was afraid."] },
      follow: { where: "With Jesus", passage: "Matthew chapter 4", lines: ["Peter left his nets and followed Jesus."] },
    },
  },
  andrew: {
    when: "About two thousand years ago, when Jesus called his followers.",
    where: "By the Sea of Galilee.",
    passage: "Matthew chapter 4 and John chapter 1",
    scenes: {
      nets: { where: "The Sea of Galilee", passage: "Matthew chapter 4", lines: ["Andrew and Peter were casting a net into the sea."] },
      brother: { where: "With Peter", passage: "John chapter 1", lines: ["Andrew brought his brother Peter to Jesus."] },
      jesus: { where: "Where Jesus was staying", passage: "John chapter 1", lines: ["Andrew met Jesus and wanted others to meet him too."] },
    },
  },
  magdalene: {
    when: "About two thousand years ago, when Jesus rose.",
    where: "The tomb near Jerusalem.",
    passage: "John chapter 20",
    scenes: {
      tomb: { where: "The tomb", passage: "John chapter 20", lines: ["Mary went to the tomb and found it empty."] },
      risen: { where: "Near the tomb", passage: "John chapter 20", lines: ["Jesus spoke her name, and she knew he was alive."] },
      tell: { where: "With Jesus' friends", passage: "John chapter 20", lines: ["She told the others, I have seen the Lord."] },
    },
  },
  martha: {
    when: "About two thousand years ago, when Jesus visited his friends.",
    where: "Bethany.",
    passage: "Luke chapter 10 and John chapter 11",
    scenes: {
      serve: { where: "Martha's home", passage: "Luke chapter 10", lines: ["Martha welcomed Jesus and worked hard to serve."] },
      listen: { where: "Martha's home", passage: "Luke chapter 10", lines: ["Jesus taught Martha to sit and listen too."] },
      hope: { where: "Bethany", passage: "John chapter 11", lines: ["Jesus said, I am the resurrection and the life."] },
    },
  },
  maryb: {
    when: "About two thousand years ago, when Jesus visited his friends.",
    where: "Bethany.",
    passage: "Luke chapter 10 and John chapter 12",
    scenes: {
      feet: { where: "Martha's home", passage: "Luke chapter 10", lines: ["Mary sat at Jesus' feet and listened."] },
      listen: { where: "Martha's home", passage: "Luke chapter 10", lines: ["Jesus said Mary had chosen what is good."] },
      sisters: { where: "Bethany", passage: "Luke chapter 10", lines: ["Mary and Martha were sisters, and Jesus loved them."] },
    },
  },
  zacchaeus: {
    when: "About two thousand years ago, when Jesus was teaching.",
    where: "Jericho.",
    passage: "Luke chapter 19",
    scenes: {
      tree: { where: "Jericho", passage: "Luke chapter 19", lines: ["Zacchaeus climbed a sycamore tree to see Jesus."] },
      jesus: { where: "Under the tree", passage: "Luke chapter 19", lines: ["Jesus looked up and called Zacchaeus by name."] },
      home: { where: "Zacchaeus's house", passage: "Luke chapter 19", lines: ["Jesus said he came to seek and save the lost."] },
    },
  },
  bartimaeus: {
    when: "About two thousand years ago, when Jesus was on the road.",
    where: "Jericho.",
    passage: "Mark chapter 10",
    scenes: {
      road: { where: "The road by Jericho", passage: "Mark chapter 10", lines: ["Bartimaeus sat by the road and called out to Jesus."] },
      call: { where: "The road", passage: "Mark chapter 10", lines: ["People told him to be quiet, but he called even louder."] },
      see: { where: "Jericho", passage: "Mark chapter 10", lines: ["Jesus healed him, and Bartimaeus could see."] },
    },
  },
  paul: {
    when: "About two thousand years ago, after Jesus rose.",
    where: "On the road to Damascus, and later on a ship.",
    passage: "Acts chapter 9 and Acts chapter 27",
    scenes: {
      light: { where: "The road to Damascus", passage: "Acts chapter 9", lines: ["A bright light shone, and Jesus spoke to Paul."] },
      ship: { where: "On a ship", passage: "Acts chapter 27", lines: ["Paul was on a ship in a storm, and God kept the people safe."] },
      tell: { where: "The places Paul traveled", passage: "Acts chapter 9", lines: ["Paul told the good news that Jesus died and rose."] },
    },
  },
  lydia: {
    when: "About two thousand years ago, after Jesus rose.",
    where: "Philippi, by the river.",
    passage: "Acts chapter 16",
    scenes: {
      river: { where: "The river outside Philippi", passage: "Acts chapter 16", lines: ["Lydia met Paul and his friends by the river."] },
      listen: { where: "By the river", passage: "Acts chapter 16", lines: ["The Lord opened Lydia's heart to listen."] },
      home: { where: "Lydia's home in Philippi", passage: "Acts chapter 16", lines: ["Lydia opened her home to Jesus' people."] },
    },
  },
  timothy: {
    when: "About two thousand years ago, after Jesus rose.",
    where: "Timothy was from Lystra. Paul taught him to follow Jesus.",
    passage: "Acts chapter 16 and 2 Timothy chapter 1",
    scenes: {
      word: { where: "Timothy's home", passage: "2 Timothy chapter 3", lines: ["Timothy learned the holy writings from childhood."] },
      grandma: { where: "Timothy's family", passage: "2 Timothy chapter 1", lines: ["Timothy's grandmother Lois and his mother Eunice trusted God."] },
      paul: { where: "On the road with Paul", passage: "Acts chapter 16", lines: ["Paul loved Timothy and taught him to follow Jesus."] },
    },
  },
  dorcas: {
    when: "About two thousand years ago, after Jesus rose.",
    where: "Joppa.",
    passage: "Acts chapter 9",
    scenes: {
      sew: { where: "Joppa", passage: "Acts chapter 9", lines: ["Dorcas, also called Tabitha, made clothes for people in need."] },
      help: { where: "Joppa", passage: "Acts chapter 9", lines: ["She was always doing good and helping the poor."] },
      risen: { where: "Joppa", passage: "Acts chapter 9", lines: ["Peter prayed, and God raised Dorcas up."] },
    },
  },
};
