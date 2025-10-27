(function () {
  var names = ["Bill", "John", "Jen", "Jason", "Paul", "Frank", "Steven", "Larry", "Paula", "Laura", "Jim"];

  for (var i = 0; i < names.length; i++) {
    var firstLetter = names[i].charAt(0).toLowerCase();

    if (firstLetter === "j") {
      byeSpeaker.speak(names[i]);
    } else {
      helloSpeaker.speak(names[i]);
    }
  }

  // --- Додатковий функціонал ---
  console.log("\n--- Додаткове завдання ---");
  console.log("Перевірка, чи закінчується ім’я на голосну літеру:");

  function endsWithVowel(name) {
    var lastChar = name.charAt(name.length - 1).toLowerCase();
    var vowels = ["a", "e", "i", "o", "u"];
    return vowels.includes(lastChar);
  }

  for (var i = 0; i < names.length; i++) {
    if (endsWithVowel(names[i])) {
      console.log("🔹 " + names[i] + " — закінчується на голосну");
    } else {
      console.log("▫️ " + names[i] + " — закінчується на приголосну");
    }
  }
})();
