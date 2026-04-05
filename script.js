document.addEventListener('DOMContentLoaded', () => {
  const spinButton = document.getElementById('spinButton');
  const resultText = document.getElementById('resultText');
  const feedback = document.getElementById('feedback');

  let isSpinning = false;

  // Funktion, die eine zufällige "Belohnung" bestimmt
  function generateResult() {
      const results = ["MEGA WIN!", "Kleine Chance", "Verlust", "BONUS!", "Glück!", "NEUTRAL"];
      const randomIndex = Math.floor(Math.random() * results.length);
      return results[randomIndex];
  }

  // Hauptfunktion, die die Spielmechanik steuert
  function handleSpin() {
      if (isSpinning) return;
      isSpinning = true;
      spinButton.disabled = true;
      feedback.textContent = "Spinn... Halten Sie die Luft!";

      // 1. Visuelle Vorbereitung (Dopamin-Hook: Spannung aufbauen)
      resultText.textContent = "LOADING...";
      spinButton.style.backgroundColor = '#FF4100'; // Wechsel zur Spannung

      // Simuliere eine kurze Verzögerung für den "Spin"-Effekt
      setTimeout(() => {
          const finalResult = generateResult();
          
          // 2. Die Belohnung (Dopamin-Kick: Sofortige, leuchtende Veränderung)
          resultText.textContent = finalResult;
          
          // Zufällige, intensive Farbe basierend auf dem Ergebnis
          if (finalResult.includes("WIN") || finalResult.includes("BONUS")) {
              resultText.style.color = '#00FF41'; // Grün für Sieg
              feedback.textContent = "🎉 Sie haben gewonnen! Feel the rush! 🎉";
              spinButton.style.backgroundColor = '#00FF41';
          } else if (finalResult.includes("Verlust")) {
              resultText.style.color = '#FF00FF'; // Pink für Enttäuschung
              feedback.textContent = "😔 Wiederholung. Versuch es noch einmal!";
              spinButton.style.backgroundColor = '#FF00FF';
          } else {
              resultText.style.color = '#FFFF00'; // Gelb für Neutral
              feedback.textContent = "Neutraler Lauf. Versuchen Sie es erneut!";
              spinButton.style.backgroundColor = '#00CC44';
          }
          
          isSpinning = false;
          spinButton.disabled = false;
      }, 2000); // 2 Sekunden Verzögerung für den "Spin"-Effekt
  }

  // Event Listener
  spinButton.addEventListener('click', handleSpin);
});
