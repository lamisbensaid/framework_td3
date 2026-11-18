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