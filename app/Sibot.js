const TelegramBot = require("node-telegram-bot-api");
const commands = require("../libs/commands");
const { helpText, invalidCommand } = require("../libs/constant");

class Sibot extends TelegramBot {
  constructor(token, options) {
    super(token, options);
    this.on("message", (data) => {
      const isInCommands = Object.values(commands).some((command) => command.test(data.text));
      if (!isInCommands) {
        this.sendMessage(data.chat.id, invalidCommand, {
          reply_markup: {
            inline_keyboard: [
              [
                {
                  text: "Help Me!",
                  callback_data: "go_to_help"
                }
              ]
            ]
          }
        });

        this.on("callback_query", (callbackQuery) => {
          const msg = callbackQuery.data;
          if (msg === "go_to_help") {
            this.sendMessage(callbackQuery.message.chat.id, helpText);
          }
        });
      }
    });
  }

  getSticker() {
    this.on("sticker", (data) => {
      this.sendMessage(data.chat.id, data.sticker.emoji);
    })
  }

  getGreetings() {
    this.onText(commands.greetings, async (msg) => {
      try {
        const data = await this.getMe()
        this.sendMessage(msg.chat.id, `Hello, ${msg.chat.first_name}.\n My name is ${data.first_name}, Can I help you?`);
      } catch (error) {
        console.log(error)
      }
    });
  }

  getQuotesAnime() {
    this.onText(commands.anime, async (data) => {
      const quoteAnimeEndpoint = "https://katanime.vercel.app/api/getrandom"
      try {
        const apiCall = await fetch(quoteAnimeEndpoint)
        const response = await apiCall.json()
        for (let i = 0; i < 1; i++) {
          const quotes = response.result[i]
          this.sendMessage(data.chat.id, `"${quotes.indo}"\n\n- ${quotes.character} (${quotes.anime})`)
        }
      } catch (error) {
        this.sendMessage(data.chat.id, "Please try again later.")
      }
    })
  }

  getQuotes() {
    this.onText(commands.quote, async (data) => {
      const quoteAnimeEndpoint = "https://katanime.vercel.app/api/getrandom"
      try {
        const apiCall = await fetch(quoteAnimeEndpoint)
        const response = await apiCall.json()
        for (let i = 0; i < 1; i++) {
          const quotes = response.result[i]
          this.sendMessage(data.chat.id, `"${quotes.english}"\n\n- ${quotes.character} (${quotes.anime})`)
        }
      } catch (error) {
        this.sendMessage(data.chat.id, "Please try again later.")
      }
    })
  }

  getNews() {
    this.onText(commands.news, async (data) => {
      const newsEndpoint = "https://jakpost.vercel.app/api/category/indonesia"
      try {
        const apiCall = await fetch(newsEndpoint)
        const response = await apiCall.json()

        for (let i = 0; i < 2; i++) {
          const news = response.posts[i]
          const { title, link, image } = news
          this.sendPhoto(data.chat.id, image, { caption: `${title}\n\n${link}` })
        }
      } catch (error) {
        this.sendMessage(data.chat.id, "Please try again later.")
      }
    })
  }

  getQuake() {
    this.onText(commands.quake, async (data) => {
      const quakeEndpoint = "https://data.bmkg.go.id/DataMKG/TEWS/autogempa.json"
      try {
        const apiCall = await fetch(quakeEndpoint)
        const response = await apiCall.json()
        const quake = response.Infogempa.gempa
        const { Tanggal, Jam, Magnitude, Kedalaman, Wilayah, Potensi, Coordinates, Shakemap } = quake
        const urlImage = "https://data.bmkg.go.id/DataMKG/TEWS/" + Shakemap
        this.sendPhoto(data.chat.id, urlImage,
          { caption: `Info Gempa Terbaru:\n\n${Tanggal} / ${Jam}\nMagnitude: ${Magnitude}\nKedalaman: ${Kedalaman}\nWilayah: ${Wilayah}\nPotensi: ${Potensi}\nKoordinat: ${Coordinates}` })
      } catch (error) {
        this.sendMessage(data.chat.id, "Please try again later.")
      }
    })
  }

  getHelp() {
    this.onText(commands.help, async (data) => {
      this.sendMessage(data.chat.id, helpText)
    })
  }
}

module.exports = Sibot;