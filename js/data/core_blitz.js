// VOLTSTAGE — Center Core "FEUD BLITZ" Top-5 Survey Showdowns (15 Boards)
// Each board has 5 ranked answers (300, 250, 200, 150, 100 = 1,000 PTS total)
// Aliases allow the host to type a spoken guess without spoiling hidden slots!
window.VOLT_CORE_BLITZ = [
  {
    id: 'feud_mc_mobs',
    tag: 'GAMING',
    prompt: 'Top 5 Most Iconic Hostile Mobs in Minecraft',
    answers: [
      { label: 'Creeper', pts: 300, aliases: ['creeper', 'creepers'] },
      { label: 'Zombie', pts: 250, aliases: ['zombie', 'zombies'] },
      { label: 'Skeleton', pts: 200, aliases: ['skeleton', 'skeletons', 'skelly'] },
      { label: 'Enderman', pts: 150, aliases: ['enderman', 'endermen', 'ender man'] },
      { label: 'Ender Dragon', pts: 100, aliases: ['ender dragon', 'dragon', 'spider', 'wither'] }
    ]
  },
  {
    id: 'feud_game_chars',
    tag: 'GAMING',
    prompt: 'Top 5 Most Recognizable Video Game Characters of All Time',
    answers: [
      { label: 'Mario', pts: 300, aliases: ['mario', 'super mario'] },
      { label: 'Pikachu', pts: 250, aliases: ['pikachu'] },
      { label: 'Sonic the Hedgehog', pts: 200, aliases: ['sonic', 'sonic the hedgehog'] },
      { label: 'Steve (Minecraft)', pts: 150, aliases: ['steve', 'minecraft steve', 'pac man', 'pacman'] },
      { label: 'Link (Zelda)', pts: 100, aliases: ['link', 'zelda', 'master chief', 'kratos'] }
    ]
  },
  {
    id: 'feud_rage_quit',
    tag: 'GAMING',
    prompt: 'Top 5 Reasons Gamers Rage-Quit a Match',
    answers: [
      { label: 'Lag / High Ping / Disconnect', pts: 300, aliases: ['lag', 'ping', 'internet', 'wifi', 'disconnect', 'connection'] },
      { label: 'Bad / Toxic Teammates', pts: 250, aliases: ['teammates', 'team', 'toxic', 'throwing', 'trolls', 'bad team'] },
      { label: 'Cheaters / Hackers', pts: 200, aliases: ['cheater', 'cheaters', 'hacker', 'hackers', 'aimbot', 'smurf'] },
      { label: 'Losing Streak / Getting Destroyed', pts: 150, aliases: ['losing', 'loss', 'getting destroyed', 'sweats', 'tryhards', 'dying'] },
      { label: 'Bugs / Controller / Battery Died', pts: 100, aliases: ['bug', 'glitch', 'controller', 'battery', 'crash', 'mom'] }
    ]
  },
  {
    id: 'feud_anime',
    tag: 'POP CULTURE',
    prompt: 'Top 5 Most Famous Anime Series Worldwide',
    answers: [
      { label: 'Dragon Ball (Z)', pts: 300, aliases: ['dragon ball', 'dragonball', 'dbz', 'goku'] },
      { label: 'Naruto', pts: 250, aliases: ['naruto', 'shippuden'] },
      { label: 'One Piece', pts: 200, aliases: ['one piece', 'onepiece', 'luffy'] },
      { label: 'Attack on Titan', pts: 150, aliases: ['attack on titan', 'aot', 'shingeki'] },
      { label: 'Pokemon / Demon Slayer / Death Note', pts: 100, aliases: ['pokemon', 'demon slayer', 'death note', 'jjk', 'jujutsu kaisen'] }
    ]
  },
  {
    id: 'feud_superheroes',
    tag: 'POP CULTURE',
    prompt: 'Top 5 Most Iconic Superheroes of All Time',
    answers: [
      { label: 'Spider-Man', pts: 300, aliases: ['spiderman', 'spider-man', 'spider man', 'peter parker'] },
      { label: 'Batman', pts: 250, aliases: ['batman', 'bruce wayne'] },
      { label: 'Superman', pts: 200, aliases: ['superman', 'clark kent'] },
      { label: 'Iron Man', pts: 150, aliases: ['iron man', 'ironman', 'tony stark'] },
      { label: 'Wonder Woman / Hulk / Captain America', pts: 100, aliases: ['wonder woman', 'hulk', 'captain america', 'thor', 'wolverine'] }
    ]
  },
  {
    id: 'feud_fastfood',
    tag: 'REAL WORLD',
    prompt: 'Top 5 Most Famous Fast Food Chains Globally',
    answers: [
      { label: 'McDonald\'s', pts: 300, aliases: ['mcdonalds', 'mcdonald', 'maccas', 'mickey d'] },
      { label: 'KFC', pts: 250, aliases: ['kfc', 'kentucky fried chicken'] },
      { label: 'Burger King', pts: 200, aliases: ['burger king', 'bk'] },
      { label: 'Subway', pts: 150, aliases: ['subway'] },
      { label: 'Pizza Hut / Domino\'s / Taco Bell', pts: 100, aliases: ['pizza hut', 'dominos', 'domino', 'taco bell', 'wendys', 'starbucks'] }
    ]
  },
  {
    id: 'feud_travel_forget',
    tag: 'REAL WORLD',
    prompt: 'Top 5 Things People Always Forget to Pack When Traveling',
    answers: [
      { label: 'Phone Charger / Power Bank', pts: 300, aliases: ['charger', 'phone charger', 'cable', 'power bank', 'adapter'] },
      { label: 'Toothbrush / Toothpaste', pts: 250, aliases: ['toothbrush', 'toothpaste', 'toiletries'] },
      { label: 'Socks / Underwear', pts: 200, aliases: ['socks', 'underwear', 'clothes'] },
      { label: 'Passport / ID / Tickets', pts: 150, aliases: ['passport', 'id', 'wallet', 'ticket', 'money'] },
      { label: 'Headphones / Sunglasses / Deodorant', pts: 100, aliases: ['headphones', 'earbuds', 'airpods', 'sunglasses', 'deodorant', 'medicine'] }
    ]
  },
  {
    id: 'feud_apps',
    tag: 'TECH',
    prompt: 'Top 5 Apps People Check First Thing in the Morning',
    answers: [
      { label: 'WhatsApp / Messages', pts: 300, aliases: ['whatsapp', 'messages', 'text', 'imessage', 'texts'] },
      { label: 'Instagram', pts: 250, aliases: ['instagram', 'insta', 'ig'] },
      { label: 'TikTok', pts: 200, aliases: ['tiktok', 'tik tok'] },
      { label: 'YouTube', pts: 150, aliases: ['youtube', 'yt'] },
      { label: 'X (Twitter) / Snapchat / Discord', pts: 100, aliases: ['twitter', 'x', 'snapchat', 'snap', 'discord', 'email', 'mail'] }
    ]
  },
  {
    id: 'feud_sports',
    tag: 'SPORTS',
    prompt: 'Top 5 Most Popular Sports in the World',
    answers: [
      { label: 'Football (Soccer)', pts: 300, aliases: ['football', 'soccer'] },
      { label: 'Basketball', pts: 250, aliases: ['basketball', 'nba'] },
      { label: 'Cricket', pts: 200, aliases: ['cricket'] },
      { label: 'Tennis', pts: 150, aliases: ['tennis'] },
      { label: 'Volleyball / Boxing / Baseball / F1', pts: 100, aliases: ['volleyball', 'boxing', 'mma', 'ufc', 'baseball', 'f1', 'formula 1', 'hockey'] }
    ]
  },
  {
    id: 'feud_esports_games',
    tag: 'GAMING',
    prompt: 'Top 5 Biggest Competitive Esports Titles',
    answers: [
      { label: 'League of Legends', pts: 300, aliases: ['league', 'lol', 'league of legends'] },
      { label: 'Counter-Strike (CS2 / CS:GO)', pts: 250, aliases: ['cs', 'cs2', 'csgo', 'counter strike', 'counter-strike'] },
      { label: 'Valorant', pts: 200, aliases: ['valorant', 'val'] },
      { label: 'Dota 2', pts: 150, aliases: ['dota', 'dota 2', 'dota2'] },
      { label: 'Fortnite / Rocket League / Overwatch', pts: 100, aliases: ['fortnite', 'rocket league', 'overwatch', 'cod', 'call of duty', 'apex'] }
    ]
  },
  {
    id: 'feud_pizza_toppings',
    tag: 'FOOD',
    prompt: 'Top 5 Most Popular Pizza Toppings',
    answers: [
      { label: 'Pepperoni', pts: 300, aliases: ['pepperoni'] },
      { label: 'Extra Cheese / Mozzarella', pts: 250, aliases: ['cheese', 'extra cheese', 'mozzarella'] },
      { label: 'Mushrooms', pts: 200, aliases: ['mushroom', 'mushrooms'] },
      { label: 'Olives / Bell Peppers / Onions', pts: 150, aliases: ['olives', 'olive', 'peppers', 'bell pepper', 'onions', 'onion', 'jalapeno'] },
      { label: 'Chicken / Sausage / Pineapple', pts: 100, aliases: ['chicken', 'sausage', 'pineapple', 'bacon', 'ham', 'beef'] }
    ]
  },
  {
    id: 'feud_superpowers',
    tag: 'FUN',
    prompt: 'Top 5 Superpowers Everyone Wishes They Had',
    answers: [
      { label: 'Flight (Flying)', pts: 300, aliases: ['fly', 'flying', 'flight'] },
      { label: 'Invisibility', pts: 250, aliases: ['invisible', 'invisibility'] },
      { label: 'Teleportation', pts: 200, aliases: ['teleport', 'teleportation'] },
      { label: 'Mind Reading (Telepathy)', pts: 150, aliases: ['mind reading', 'read minds', 'telepathy'] },
      { label: 'Time Travel / Super Speed / Stop Time', pts: 100, aliases: ['time travel', 'stop time', 'time', 'super speed', 'speed', 'strength', 'immortality'] }
    ]
  }
];
