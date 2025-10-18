import { Request, Response } from "express";
import { ProdutoModel } from "../models/produtoModel";

 const produtoModel = new ProdutoModel();

 export const getProdutos = async (re: Request, res: Response) => {
    try {
      const produtos = await produtoModel.getAll();
      
    } catch (error) {
      res.status(500).json({message: "Erro ao buscar produtos", error})
    }

 }