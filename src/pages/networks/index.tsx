import { useEffect, useState } from "react";
import { db } from "../../services/firebaseConnection";
import { setDoc, doc, getDoc } from "firebase/firestore";
import Header from "../../components/Header";
import Input from "../../components/input";

export default function Networks() {
  const [facebook, setFacebook] = useState("");
  const [instagram, setInstagram] = useState("");
  const [youtube, setYoutube] = useState("");

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();

    setDoc(doc(db, "social", "link"), {
      facebook: facebook,
      instagram: instagram,
      youtube: youtube,
    })
      .then(() => {
        alert("Links salvos com sucesso!");
      })
      .catch((error) => {
        console.error("Erro ao salvar os links: ", error);
        alert("Erro ao salvar os links. Tente novamente.");
      });
  }

  useEffect(() => {
    function loadLinks() {
      getDoc(doc(db, "social", "link"))
        .then((snapshot) => {
          if (snapshot.exists()) {
            const data = snapshot.data();
            setFacebook(data.facebook || "");
            setInstagram(data.instagram || "");
            setYoutube(data.youtube || "");
          }
        })
        .catch((error) => {
          console.error("Erro ao carregar os links: ", error);
        });
    }

    loadLinks();
  }, []);

  return (
    <div className="flex items-center flex-col min-h-screen pb-7 px-2">
      <Header />
      <h1 className="text-white text-2xl font-medium mt-8 mb-4">
        Minhas redes sociais
      </h1>

      <form className="flex flex-col max-w-xl w-full" onSubmit={handleSubmit}>
        <label className="text-white font-medium mt-2 mb-3">
          Link do Facebook
        </label>
        <Input
          type="url"
          placeholder="Digite o link do facebook..."
          value={facebook}
          onChange={(e) => setFacebook(e.target.value)}
        />

        <label className="text-white font-medium mt-2 mb-3">
          Link do Instagram
        </label>
        <Input
          type="url"
          placeholder="Digite o link do instagram..."
          value={instagram}
          onChange={(e) => setInstagram(e.target.value)}
        />

        <label className="text-white font-medium mt-2 mb-3">
          Link do Youtube
        </label>
        <Input
          type="url"
          placeholder="Digite o link do youtube..."
          value={youtube}
          onChange={(e) => setYoutube(e.target.value)}
        />

        <button
          type="submit"
          className="text-white bg-blue-600 h-9 rounded-md flex items-center justify-center mb-7 font-medium"
        >
          Salvar links
        </button>
      </form>
    </div>
  );
}
