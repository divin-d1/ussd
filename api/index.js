export default function handler(req, res) {
  const { sessionId, phoneNumber, text = "" } = req.body;

  // we need some apis from backend to be 
  // called on some options so i replaced them with dummy data
  let response = "";

  if (text === "") {
    response = `CON Welcome to Safi Circles
1. Ibibina ndimo
2. Injira mu Kibina
3. Umusanzu
4. Inyishyu
5. Ubufasha`;
  } else if (text === "1") {
    // fetch based on someone's phone number 
    response = `CON Ibibina byose ndimo
1. Twiteze Imbere
2. Ngwino
3. Nawe wakira`;
  } else if (text === "1*1") {
    response = `CON Twiteze Imbere
1. Ibyerekeye ikibina
2. Icyo nshinzwe`;
  } else if (text === "1*1*1") {
    // fetch all circle he or she selected 
    response = `END Twiteze Imbere
Ikibina kigamije guteza imbera abaturage batanga amafaranga buri cyumweru`;
  } else if (text === "2") {
    response = `CON Shyiramo uburyo bwo kwinjira mu kibina
1. Koresha code
2. Reba ibinina rusange`;
  } else if (text === "2*1") {
    //use invitation code to join a circle and then verify 
    // if it exist and give message accordingly
    response = `CON Shyiramo code y'ubutumire`;
  } else if (text.startsWith("2*1*")) {
    const inputs = text.split("*");
    if (inputs.length === 3) {
      const inviteCode = inputs[2];

      // you need to see if that circle exist 
      response = `END Kwiyandikisha byagenze neza`;
    }
  } else if (text === "2*2") {

    // for public circles 
    response = `CON Hitamo ikibina
1. Ngwino
2. Tuza
3. Tera Imbere
4. Igurire`;
  } else if (text === "2*2*1") {
    response = `END Kwiyandikisha muri Ngwino byarangiye`;
  }

  res.setHeader("Content-Type", "text/plain");
  res.status(200).send(response);
};
