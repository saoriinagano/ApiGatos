import { useEffect, useState } from "react";
import "./CatGallery.css"; // Importação do estilo!

export function CatGallery() {
  const [tags, setTags] = useState([]);
  const [selectedTag, setSelectedTag] = useState("");
  const [text, setText] = useState("");
  const [fontSize, setFontSize] = useState(40); // Aumentei o padrão
  const [fontColor, setFontColor] = useState("white");
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setTags(["cute", "orange", "sleepy", "lovely", "funny", "cool"]);
  }, []);

  async function handleSearchByTag() {
    if (!selectedTag) {
      setError("Por favor, selecione uma tag primeiro! 🐾");
      return;
    }
    setLoading(true);
    setError("");
    // Adicionando um timestamp para evitar cache e forçar a atualização da imagem
    const endpoint = `https://cataas.com/cat/${selectedTag}?t=${Date.now()}`;
    setImages([endpoint]);
    setLoading(false);
  }

  async function handleRandomCat() {
    setLoading(true);
    setError("");
    const endpoint = `https://cataas.com/cat?t=${Date.now()}`;
    setImages([endpoint]);
    setLoading(false);
  }

  async function handleCatWithText() {
    if (!text) {
      setError("Escreva algo para o gato dizer! 😸");
      return;
    }
    setLoading(true);
    setError("");
    // Correção da URL para o CATAAS API
    const endpoint = `https://cataas.com/cat/says/${encodeURIComponent(text)}?fontSize=${fontSize}&fontColor=${fontColor}&t=${Date.now()}`;
    setImages([endpoint]);
    setLoading(false);
  }

  return (
    <div className="container">
      <h2>Galeria de Gatos 🐾</h2>

      <div className="input-group">
        <label htmlFor="tag">Personalidade: </label>
        <select
          id="tag"
          value={selectedTag}
          onChange={(event) => setSelectedTag(event.target.value)}
        >
          <option value="">Selecione uma tag</option>
          {tags.map((tag) => (
            <option key={tag} value={tag}>
              {tag}
            </option>
          ))}
        </select>
      </div>

      <div className="input-group">
        <label htmlFor="text">O gato diz: </label>
        <input
          id="text"
          type="text"
          placeholder="Ex: Miau!"
          value={text}
          onChange={(event) => setText(event.target.value)}
        />
      </div>

      <div className="input-group">
        <label htmlFor="fontSize">Tam. Fonte: </label>
        <input
          id="fontSize"
          type="number"
          value={fontSize}
          onChange={(event) => setFontSize(event.target.value)}
        />
      </div>

      <div className="input-group">
        <label htmlFor="fontColor">Cor da Fonte: </label>
        <input
          id="fontColor"
          type="text"
          value={fontColor}
          onChange={(event) => setFontColor(event.target.value)}
        />
      </div>

      <div className="button-container">
        <button onClick={handleSearchByTag}>Buscar por Tag</button>
        <button onClick={handleRandomCat} style={{backgroundColor: '#be4bdb'}}>Surpreenda-me ✨</button>
        <button onClick={handleCatWithText} style={{backgroundColor: '#22b8cf'}}>Gato Falante</button>
      </div>

      {loading && <p className="loading">Procurando gatinhos... 🐾</p>}
      {error && <p className="error">{error}</p>}

      <div className="image-display">
        {images.map((image, index) => (
          <img key={index} src={image} alt="Gato" className="cat-img" width="350" />
        ))}
      </div>
    </div>
  );
}