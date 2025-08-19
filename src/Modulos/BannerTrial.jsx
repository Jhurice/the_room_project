import "./BannerTrial.css"
export default function BannerTrial() {
  return (
    <div className="contenedor">
      <div classname="img-fondo" >

        <div >
          <h2 >
            Start your free trial today!
          </h2>
          <p >
            This is a clear and concise call to action that encourages users to
            sign up for a free trial of StreamVibe.
          </p>
        </div>

        <button className="botonTrial"  >
          Start Free Trial
        </button>
      </div>
    </div>
  );
}
