import React from "react";
import { Link } from "react-router-dom";
import "../styles/vincular.css";

function Vincular() {
  return (
    <div className="buscar-container">
     
     <header className="nav">
            <img src="/logo.jpg" alt="logo" width="50" height='40px' />
            <nav className="menu">
              <Link to="/">página inicial</Link>
              <Link to="/andar">atrações</Link>
              <Link to="/data">data e hora</Link>
              <Link to="/inscricao">inscrição</Link>
              <Link to="/login">login</Link>
             
            </nav>
            <img src="/selo.png" alt="icone" width="100" />
          </header>

      <div className="main-content">
        <h1 className="title">Vincular Visitante</h1>

        {/* Painel de busca */}
        <div className="search-section">
          <h2>BUSCAR VISITANTE</h2>
          <div className="search-box">
            <div className="input-group">
              <label>Digite nome ou CPF</label>
              <input
                type="text"
                placeholder="Digite nome ou CPF"
              />
            </div>
            <button className="search-button">
              BUSCAR
            </button>
          </div>
        </div>

        {/* Painel de vínculo */}
        <div className="visitor-data">
          <h2>VINCULAR VISITANTE</h2>
          <div className="data-row">
            <div className="data-field">
              <label>NOME:</label>
              <div className="data-value">João Silva</div>
            </div>
            <div className="data-field">
              <label>CPF:</label>
              <div className="data-value">123.456.789-00</div>
            </div>
          </div>
          <div className="data-row">
            <div className="data-field">
              <label>ID VISITANTE:</label>
              <div className="data-value">123456789-0</div>
            </div>
            <div className="data-field">
              <label>QR CODE:</label>
              <div className="data-value">QR12345</div>
            </div>
          </div>

          <button className="finalize-button">
            FINALIZAR VINCULAÇÃO
          </button>
        </div>
      </div>

      {/* Elementos decorativos do CSS */}
      <div className="el-1"></div>
      <div className="el-2"></div>
      <div className="el-3"></div>
    </div>
  );
};

export default Vincular;