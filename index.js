const telegramApi = require('node-telegram-bot-api');
const {gameOptions, againOptions} = require('./options');
const token = '8698186056:AAGN7n1AQrYfeVuYxy_CogwZsOoQ1hQxgUw'

const bot = new telegramApi(token, {polling: true});

const chats = {};


const startGame = async(chatId) => {
    await bot.sendMessage(chatId, 'Сейчас я загадаю тебе число от 0 до 9, а ты должен его угадать!');
    const randomNumber = Math.floor(Math.random() * 10);
    chats[chatId] = randomNumber;
    await bot.sendMessage(chatId, 'Отгадывай!', gameOptions);
}
// вв
const start = () => {

bot.setMyCommands([
    {command: '/start', description: 'Начальное приветствие'},
    {command: '/info', description: 'Получить информацию о пользователе'},
    {command: '/game', description: 'Игра угадай число'},
])

bot.on('message' , async msg => {
    const text = msg.text;
    const chatId = msg.chat.id;
    
    if (text === "/start") {
 return bot.sendMessage(chatId,  'Приветствую тебя')
    }
if (text === "/info") {
    return bot.sendMessage(chatId, `Тебя зовут ${msg.from.first_name} ${msg.from.last_name}`);
    }  
    if (text === '/game') {
  return startGame(chatId);
    }
    return bot.sendMessage(chatId, 'Я тебя не понимаю, попробуй еще раз!');
})

bot.on ('callback_query', msg => {
    const data = msg.data;
    const chatId = msg.message.chat.id;
    if(data === "/again") { 
   return startGame(chatId);
    }
    if(data === chats[chatId]) { 
        return  bot.sendMessage(chatId, `Поздравляю, ты отгадал число ${chats[chatId]}`, againOptions);
    } else {
        return bot.sendMessage(chatId, `К сожалению, ты не угадал, я загадал число ${chats[chatId]}`, againOptions);
    }
})

}

start();
