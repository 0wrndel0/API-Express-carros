import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import Car from "./Car.js";
import User from "./User.js"
import Sale from "./Sales.js"
dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Conectado com o MONGODB")
    } catch (error) {
        console.log("Erro: ", error);
    }
}

connectDB();

app.post("/cars", async (req, res) => {
    try {
        const newCar  = await Car.create(req.body);
        res.json(newCar);
    } catch (error) {
        res.json({ error: error.message });
    }
})



app.get("/cars", async (req, res) => {
    try {
        const cars = await Car.find();
        res.json(cars)
    } catch (error) {
        res.json({ error: error.message})
    }
})

app.put("/cars/:id", async (req, res) => {
    try {
        const carsUpdated = await Car.findByIdAndUpdate(
            req.params.id,
            req.body
        );
        res.json(carsUpdated);
    } catch (error) {
        res.json({ error: error.message})
    }
})
app.get("/cars/:id", async (req, res) => {
    try {
        const cars= await Car.findById(req.params.id);
        res.json(cars);
    } catch (error) {
        res.json({ error: error.message })
    }
})

app.delete("/cars/:id", async (req, res) => {
    try {
        const  CarsDeleted = await Car.findByIdAndDelete(req.params.id);
        res.json(CarsDeleted);
    } catch (error) {
        res.json({ error: error.message });
    }
})
app.get("/cars/brand/:brand", async (req, res) => {
    try {
      const carbrand = await Car.find({ brand: req.params.brand});
      res.json(carbrand);
    } catch (error) {
      res.json({ error: error.message });
    }
  });

  app.get("/cars/car/available", async (req, res) => {
    try {
      const carbrand = await Car.find({available: true  })
      res.json({ carbrand });
    } catch (error) {
      res.json({ error: error.message });
    }
});
app.get("/cars-count", async (req, res) => {
    try {
      const total = await Car.countDocuments();
      res.json({ total });
    } catch (error) {
      res.json({ error: error.message });
    }
});

app.patch("/cars/:id/available", async (req, res) => {
    try {
      const carsUpdated = await Car.findByIdAndUpdate(
        req.params.id,
        { available: req.body.available},
        { new: true }
      );
      res.json(carsUpdated);
    } catch (error) {
      res.json({ error: error.message });
    }
});

app.get("/cars/price/:min/:max", async (req, res)=> {
    try{  const MinMaxprice = await Car.find ({price :{$gte:Number (req.params.min),$lte :Number(req.params.max)}
   
})
res.json({MinMaxprice});
    } catch (error) {
     

        res.json({ error: error.message });
    }
})
app.get("/cars/plate/:plate", async (req, res) => {
    try {
      const carPlate = await Car.find({ plate: req.params.plate});
      res.json(carPlate);
    } catch (error) {
      res.json({ error: error.message });
    }
  });

  app.post("/Users", async (req, res) => {
    try {
        const newUser = await User.create(req.body);
        res.json(newUser);
    } catch (error) {
        res.json({ error: error.message });
    }
})

app.get("/Users", async (req, res) => {
    try {
        const Users = await User.find();
        res.json(Users)
    } catch (error) {
        res.json({ error: error.message})
    }
})
app.get("/Users/:id", async (req, res) => {
    try {
      const Search = await User.findById(req.params.id);
      res.json(Search);
    } catch (error) {
      res.json({ error: error.message });
    }
  });

  app.patch("/Users/:id", async (req, res) => {
    try {
      const userdeleted= await User.findByIdAndUpdate(
        req.params.id,
        { $set: req.body },
        { new: true }
      );
      res.json(userdeleted);
    } catch (error) {
      res.json({ error: error.message });
    }
});

app.delete("/Users/:id", async (req, res) => {
    try {
        const userdeleted = await User.findByIdAndDelete(req.params.id);
        res.json(userdeleted);
    } catch (error) {
        res.json({ error: error.message });
    }
})

app.get("/Users/email/:email", async (req, res) => {
    try {
      const user = await User.findOne({ email:req.params.email });
      res.json(user);
    } catch (error) {
      res.json({ error: error.message });
    }
});

app.get("/Users-count", async (req, res) => {
    try {
      const total = await User.countDocuments();
      res.json({ total });
    } catch (error) {
      res.json({ error: error.message });
    }
});
app.patch("/Users/:id/name", async (req, res) => {
    try {
      const updateduser = await User.findByIdAndUpdate(
        req.params.id,
        { nome: req.body.nome },
        { new: true }
      );
      res.json(updateduser);
    } catch (error) {
      res.json({ error: error.message });
    }
});

app.get("/users-exists/:email", async (req, res) => {
    try {
      const users = await User.findOne({ email: req.params.email });
      res.json({ exists: !!users });
    } catch (error) {
      res.json({ error: error.message });
    }
  });
  
app.get("/users/user/search/:name", async (req, res) => {
    try {
        const searchuser = await User.findById({  name: req.params.name,});
        res.json(searchuser);
    } catch (error) {
        res.json({ error: error.message})
    }
})


app.delete("/users/", async (req, res) => {
    try {
        const userdeleted = await User.deleteMany({});
        res.json(userdeleted);
    } catch (error) {
        res.json({ error: error.message });
    }
})




app.post("/Sales", async (req, res) => {
    try {
        const NewSale = await Sale.create(req.body);
        res.json(NewSale);
    } catch (error) {
        res.json({ error: error.message });
    }
})

app.get("/Sales", async (req, res) => {
  try {
      const sales = await Sale.find();
      res.json(sales)
  } catch (error) {
      res.json({ error: error.message})
  }
})
app.get("/Sales/:id", async (req, res) => {
  try {
      const sales = await Sale.findById(req.params.id);
      res.json(sales);
  } catch (error) {
      res.json({ error: error.message })
  }
})

app.put("/Sales/:id", async (req, res) => {
  try {
      const saleUpdated = await Sale.findByIdAndUpdate(
          req.params.id,
          req.body
      );
      res.json(saleUpdated);
  } catch (error) {
      res.json({ error: error.message})
  }
})
app.delete("/Sales/:id", async (req, res) => {
  try {
      const saleDeleted = await Sale.findByIdAndDelete(req.params.id);
      res.json(saleDeleted);
  } catch (error) {
      res.json({ error: error.message });
  }
})
app.get("/Sales/Car/:id", async (req, res) => {
  try {
      const SalesUsers = await Sale.find({ carId: req.params.id });
      res.json(SalesUsers);
  } catch (error) {
      res.json({ error: error.message })
  }
})
app.patch("/Sales/:id/status", async (req, res) => {
  try {
    const saleUpdated = await Sale.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    res.json(saleUpdated);
  } catch (error) {
    res.json({ error: error.message });
  }
});
app.get("/Sales/saleValue/:min/:max", async (req, res)=> {
  try{  const MinMaxprice = await Sale.find ({saleValue :{$gte:Number (req.params.min),$lte :Number(req.params.max)}
 
})
res.json({MinMaxprice});
  } catch (error) {
  

      res.json({ error: error.message });
  }
})

app.get("/sales/date/:date", async (req, res) => {
  try {
      const SalesDays = await Sale.find(req.params.id );
      res.json(SalesDays);
  } catch (error) {
      res.json({ error: error.message })
  }
})
app.get("/Sales-count", async (req, res) => {
  try {
    const total = await Sale.countDocuments();
    res.json({ total });
  } catch (error) {
    res.json({ error: error.message });
  }
});

app.listen(PORT, () =>

console.log("O servidor está rodando na porta: ", PORT)
);