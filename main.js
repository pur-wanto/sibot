const Sibot = require('./app/Sibot');
require('dotenv').config();

const token = process.env.TELEGRAM_TOKEN;
const options = { polling: true };

const sibot = new Sibot(token, options)

const main = () => {
  sibot.getSticker()
  sibot.getGreetings()
  sibot.getQuotesAnime()
  sibot.getQuotes()
  sibot.getNews()
  sibot.getQuake()
  sibot.getHelp()
}

main()