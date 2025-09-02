import "./Hero.css"
export default function Hero(){
    return(
        <section className="hero-section">
            <div className="hero-text">
                <h1 className="hero-title"> BEM-VINDO ao</h1>
                <h2 className="hero-subtitle" >Comfortable´s</h2>
                <h2 className="hero-phrase">Não existe nada melhor aquecer o coração com um bom café</h2>
                <p className="hero-description">Abaixo você pode ter um deslumbre de todos nossos pedidos mais requintados, mais pedidos durante toda nossa jornada de 30 anos.</p>
            </div>
            <div className=""><img src="logo.png" alt="bolo/torta" /> </div>
        </section>
    )
}