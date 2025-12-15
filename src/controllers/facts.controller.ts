import {Request, Response} from 'express';
import { facts } from '../data';

export function getRandomFact(_req: Request, res: Response):void{
    const randomFact = facts[Math.floor(Math.random() * facts.length)];
        res.json(randomFact)
}

export function getFacts(_req:Request, res:Response):void{
    res.json(facts);
}


export function addFact(req: Request, res: Response):void{
    if(!req.body){
        res.status(400).json({error: `No se recibio ningun body en la solicitud`});
    };

    //estamos definiendo el valor de fact que viene en el body
    const {fact} = req.body;

    //validamos que el valor de fact exista y sea un string
    if(!fact || typeof fact !== 'string'){
        res.status(400).json({error: `El campo fact es obligatorio y debe ser un string`

        });
        return;
    }
    facts.push(fact);
    res.status(201).json({message: `Fact agregado correctamente`, fact});
}