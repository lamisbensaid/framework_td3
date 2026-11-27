import { useState } from "react";
import styles from "./Reservation.module.css";

function Reservation() {
  // 1. Déclaration des états
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [telephone, setTelephone] = useState("");
  const [destination, setDestination] = useState("");
  const [dateDepart, setDateDepart] = useState("");
  const [nbVoyageurs, setNbVoyageurs] = useState("1");
  const [typeVoyage, setTypeVoyage] = useState("");
  const [demandes, setDemandes] = useState("");

  const [reservation, setReservation] = useState(null);
  const [erreurs, setErreurs] = useState({});
  const [showPopup, setShowPopup] = useState(false);

  // 2. Effacer l'erreur d'un champ quand l'utilisateur le modifie
  function effacerErreur(champ) {
    setErreurs((prev) => {
      const nouvellesErreurs = { ...prev };
      delete nouvellesErreurs[champ];
      return nouvellesErreurs;
    });
  }

  // 3. Validation du formulaire
  function valider() {
    const nouvellesErreurs = {};

    if (nom.trim() === "") {
      nouvellesErreurs.nom = "Veuillez saisir votre nom !";
    }
    if (email.trim() === "") {
      nouvellesErreurs.email = "Veuillez saisir votre adresse e-mail !";
    }
    if (destination === "") {
      nouvellesErreurs.destination = "Veuillez choisir une destination !";
    }
    if (dateDepart === "") {
      nouvellesErreurs.dateDepart = "Veuillez renseigner la date de départ !";
    }
    if (Number(nbVoyageurs) < 1) {
      nouvellesErreurs.nbVoyageurs =
        "Le nombre de voyageurs doit être supérieur ou égal à 1 !";
    }

    setErreurs(nouvellesErreurs);
    return Object.keys(nouvellesErreurs).length === 0;
  }

  // 4. Soumission du formulaire
  function handleSubmit(e) {
    e.preventDefault();

    if (!valider()) return;

    setReservation({
      nom,
      email,
      telephone,
      destination,
      dateDepart,
      nbVoyageurs,
      typeVoyage,
      demandes,
    });
    setShowPopup(true);
  }

  // 5. Réinitialisation
  function handleReset() {
    setNom("");
    setEmail("");
    setTelephone("");
    setDestination("");
    setDateDepart("");
    setNbVoyageurs("1");
    setTypeVoyage("");
    setDemandes("");
    setReservation(null);
    setErreurs({});
  }

  // 6. Affichage
  return (
    <section className={styles.container}>
      <h2>Réservez votre voyage</h2>

      <form onSubmit={handleSubmit} noValidate>
        {/* NOM */}
        <div className={styles.formGroup}>
          <label>Nom et prénom :</label>
          <input
            type="text"
            className={erreurs.nom ? styles.inputError : ""}
            value={nom}
            onChange={(e) => {
              setNom(e.target.value);
              effacerErreur("nom");
            }}
            placeholder="Votre nom et prénom"
          />
          {erreurs.nom && <span className={styles.errorMessage}>{erreurs.nom}</span>}
        </div>

        {/* EMAIL */}
        <div className={styles.formGroup}>
          <label>Adresse e-mail :</label>
          <input
            type="email"
            className={erreurs.email ? styles.inputError : ""}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              effacerErreur("email");
            }}
            placeholder="exemple@gmail.com"
          />
          {erreurs.email && (
            <span className={styles.errorMessage}>{erreurs.email}</span>
          )}
        </div>

        {/* TÉLÉPHONE */}
        <div className={styles.formGroup}>
          <label>Téléphone :</label>
          <input
            type="tel"
            value={telephone}
            onChange={(e) => setTelephone(e.target.value)}
            placeholder="Votre numéro de téléphone"
          />
        </div>

        {/* DESTINATION */}
        <div className={styles.formGroup}>
          <label>Destination :</label>
          <select
            className={erreurs.destination ? styles.inputError : ""}
            value={destination}
            onChange={(e) => {
              setDestination(e.target.value);
              effacerErreur("destination");
            }}
          >
            <option value="">-- Choisir une destination --</option>
            <option value="Santorin">Santorin</option>
            <option value="Bali">Bali</option>
            <option value="Rome">Rome</option>
            <option value="Istanbul">Istanbul</option>
          </select>
          {erreurs.destination && (
            <span className={styles.errorMessage}>{erreurs.destination}</span>
          )}
        </div>

        {/* DATE DE DÉPART */}
        <div className={styles.formGroup}>
          <label>Date de départ :</label>
          <input
            type="date"
            className={erreurs.dateDepart ? styles.inputError : ""}
            value={dateDepart}
            onChange={(e) => {
              setDateDepart(e.target.value);
              effacerErreur("dateDepart");
            }}
          />
          {erreurs.dateDepart && (
            <span className={styles.errorMessage}>{erreurs.dateDepart}</span>
          )}
        </div>

        {/* NOMBRE DE VOYAGEURS */}
        <div className={styles.formGroup}>
          <label>Nombre de voyageurs :</label>
          <input
            type="number"
            min="1"
            className={erreurs.nbVoyageurs ? styles.inputError : ""}
            value={nbVoyageurs}
            onChange={(e) => {
              setNbVoyageurs(e.target.value);
              effacerErreur("nbVoyageurs");
            }}
          />
          {erreurs.nbVoyageurs && (
            <span className={styles.errorMessage}>{erreurs.nbVoyageurs}</span>
          )}
        </div>

        {/* TYPE DE VOYAGE */}
        <div className={styles.formGroup}>
          <label>Type de voyage :</label>
          <div className={styles.radioGroup}>
            <label>
              <input
                type="radio"
                name="typeVoyage"
                value="Économique"
                checked={typeVoyage === "Économique"}
                onChange={(e) => setTypeVoyage(e.target.value)}
              />
              Économique
            </label>
            <label>
              <input
                type="radio"
                name="typeVoyage"
                value="Confort"
                checked={typeVoyage === "Confort"}
                onChange={(e) => setTypeVoyage(e.target.value)}
              />
              Confort
            </label>
            <label>
              <input
                type="radio"
                name="typeVoyage"
                value="Luxe"
                checked={typeVoyage === "Luxe"}
                onChange={(e) => setTypeVoyage(e.target.value)}
              />
              Luxe
            </label>
          </div>
        </div>

        {/* DEMANDES PARTICULIÈRES */}
        <div className={styles.formGroup}>
          <label>Demandes particulières :</label>
          <textarea
            value={demandes}
            onChange={(e) => setDemandes(e.target.value)}
            placeholder="Ex : chambre avec vue sur mer"
          />
        </div>

        {/* BOUTONS */}
        <div className={styles.buttons}>
          <button type="submit" className={styles.submitButton}>
            Réserver
          </button>
          <button
            type="button"
            className={styles.resetButton}
            onClick={handleReset}
          >
            Réinitialiser
          </button>
        </div>
      </form>

      {/* RÉCAPITULATIF (affiché seulement si une réservation existe) */}
      {reservation && (
        <div className={styles.recap}>
          <h3>Récapitulatif de votre réservation</h3>
          <p>
            <strong>Nom :</strong> {reservation.nom}
          </p>
          <p>
            <strong>E-mail :</strong> {reservation.email}
          </p>
          <p>
            <strong>Téléphone :</strong> {reservation.telephone || "Non renseigné"}
          </p>
          <p>
            <strong>Destination :</strong> {reservation.destination}
          </p>
          <p>
            <strong>Date de départ :</strong>{" "}
            {new Date(reservation.dateDepart).toLocaleDateString("fr-FR")}
          </p>
          <p>
            <strong>Voyageurs :</strong> {reservation.nbVoyageurs}
          </p>
          <p>
            <strong>Type de voyage :</strong>{" "}
            {reservation.typeVoyage || "Non précisé"}
          </p>
          <p>
            <strong>Demandes :</strong> {reservation.demandes || "Aucune"}
          </p>
        </div>
      )}

      {/* POPUP */}
      {showPopup && (
        <div className={styles.overlay}>
          <div className={styles.popup}>
            <h3>Réservation enregistrée !</h3>
            <p>Merci {reservation?.nom}, votre réservation a bien été prise en compte.</p>
            <button onClick={() => setShowPopup(false)}>Fermer</button>
          </div>
        </div>
      )}
    </section>
  );
}

export default Reservation;
