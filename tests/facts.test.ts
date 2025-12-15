//describe lo que vamos a testear

//describe (API de facts) 
// it(debe devolver todos los facts con resultado 200)
// expect(res.statuscode).toBe(200)

//const result = await request(app).get('/api/facts');


import Request from "supertest";
import app from "../src/app";

describe('API de facts', ()=>{
    it('Debe devolver todos los facts con resultado 200', async()=>{
        const res = await Request(app).get('/api/facts');
        expect(res.statusCode).toBe(200);
    })
})
