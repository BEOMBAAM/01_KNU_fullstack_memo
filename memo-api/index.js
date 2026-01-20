import express from 'express';
import memoRouter from './memos.js';

const app = express();

app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use((req, res, next) => { // 밑 함수들이 실행되는 매 시점마다 실행됨, 실행되는 함수보다 먼저 실행됨.
    console.log(`${req.method} ${req.url} ${JSON.stringify(req.body)}`);
    next();
});

app.use("./memos", memoRouter);

app.use((req, res) => {
    res.status(404).json({
        success: false,
        error: "Resource not found"
    });
});

app.listen(3000);
