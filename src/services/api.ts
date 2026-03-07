import axios from "axios";
// json server --watch db.json significa que o json server irá assistir o arquivo db.json e atualizar os dados em tempo real sempre que houver uma mudança. Isso é útil para desenvolvimento, pois permite que você veja as alterações imediatamente sem precisar reiniciar o servidor. O comando completo seria: json-server --watch db.json --port 3000, onde --port 3000 especifica a porta em que o servidor estará rodando (neste caso, http://localhost:3000).
export const api = axios.create({
  baseURL: "http://localhost:3000"
})

// Oque é axios?
// O Axios é uma biblioteca JavaScript que facilita a realização de requisições HTTP. Ele é amplamente utilizado para se comunicar com APIs, permitindo enviar e receber dados de forma simples e eficiente. O Axios suporta recursos como interceptadores, cancelamento de requisições, transformação de dados e muito mais, tornando-o uma escolha popular para desenvolvedores que trabalham com aplicações web. e mesma coisa que fetch, porem com mais recursos e facilidades.