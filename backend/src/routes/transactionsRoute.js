import express, { Router } from "express";
import {sql} from "../config/db.js";
import {createTransaction, deleteTransaction, getTransactionByUserId, summaryTransactionByUserId} from "../controllers/transactionController.js";

const router =express.Router();


router.get("/:userId", getTransactionByUserId);


router.post("/", createTransaction);

router.delete("/:id", deleteTransaction);

router.get("/summary/:userId", summaryTransactionByUserId);

export default router;