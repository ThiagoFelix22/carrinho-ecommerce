import db from "../../db.json";
import type { ProductsProps } from "../pages/home";

// Produtos lidos direto do db.json, para o site funcionar publicado sem servidor.
export const products = db.products as ProductsProps[];
