import mongoose from 'mongoose'
import Article from '../models/Article';
import { faker } from '@faker-js/faker';

const mongooseDbOptions = {
    autoIndex: true, // Don't build indexes
    maxPoolSize: 10, // Maintain up to 10 socket connections
    serverSelectionTimeoutMS: 5000, // Keep trying to send operations for 5 seconds
    socketTimeoutMS: 45000, // Close sockets after 45 seconds of inactivity
    family: 4, // Use IPv4, skip trying IPv6
    
  };
  mongoose
    .connect('mongodb://localhost:27017/dbArticle', mongooseDbOptions)
    .then(() => {
      console.log('Connected to MongoDB');
      //should listen app here
    })
    .catch((err) => { 
      console.error('Failed to Connect to MongoDB', err);
    });
  
const fakeData = async () => {

  for (let index = 1; index <= 5; index++) {
    const brand = new Article({
      title: faker.company.catchPhrase(),
      keyword: faker.company.catchPhrase(),
      description: faker.company.catchPhrase(),
      content: faker.company.catchPhrase(),
      date: faker.date
        .past({ years: 2 })
        .toISOString() 
        .split("T")[0],
    });
    await brand.save();
    console.log('Fake article is success', index);
  }
}

try {
  fakeData();
} catch (error) {
  console.log('<<=== error ===>>',error);
}