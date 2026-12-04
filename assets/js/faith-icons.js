/* =========================================================
   VoceFede - Sacred icons and objects for each faith
   Real photographs of sacred art and objects, each with a
   child-friendly explanation. Nothing here depicts God, the
   Prophet Muhammad, or any prophet. Images are the lead
   images of the linked Wikipedia articles (see ATTRIBUTIONS).
   ========================================================= */
(function () {
  "use strict";
  window.FAITH_ICONS = {
  "orthodox": [
    {
      "name": "Christ Pantocrator (Sinai)",
      "title": "The oldest icon of Christ",
      "text": "Painted about 1500 years ago and still kept at Saint Catherine's monastery. Orthodox Christians venerate icons like this one, which means they honour the person shown, never the wood or the paint.",
      "img": "assets/img/icons/orthodox-pantocrator.jpg"
    },
    {
      "name": "The Trinity by Andrei Rublev",
      "title": "The most loved icon of all",
      "text": "Rublev painted three visitors seated at a table to show the Holy Trinity, Father, Son, and Holy Spirit, as perfect love and welcome. Notice how they lean toward one another.",
      "img": "assets/img/icons/orthodox-rublev-trinity.jpg"
    },
    {
      "name": "Our Lady of Vladimir",
      "title": "Mary, the God-bearer",
      "text": "A very old icon of the Theotokos holding the child Christ, cheek to cheek. Orthodox Christians ask her to pray for them, as the Church has done since the beginning.",
      "img": "assets/img/icons/orthodox-vladimir.jpg"
    }
  ],
  "catholic": [
    {
      "name": "Rose window, Notre-Dame",
      "title": "A window that tells the story",
      "text": "Cathedral builders filled great round windows with coloured glass so that light itself could teach the Bible stories to everyone who walked in.",
      "img": "assets/img/icons/catholic-rose-window.jpg"
    },
    {
      "name": "The Rosary",
      "title": "A prayer you can hold",
      "text": "A string of beads for counting prayers while remembering moments from the lives of Jesus and Mary. It is a calm, gentle way to pray.",
      "img": "assets/img/icons/catholic-rosary.jpg"
    },
    {
      "name": "Our Lady of Guadalupe",
      "title": "A sign of welcome",
      "text": "An image beloved across the Americas, a reminder that Mary comes close to ordinary people and asks them not to be afraid.",
      "img": "assets/img/icons/catholic-guadalupe.jpg"
    }
  ],
  "protestant": [
    {
      "name": "The Gutenberg Bible",
      "title": "The first printed Bible",
      "text": "Before the printing press, every Bible was copied by hand. Printing meant families could finally own the Scriptures and read them at home.",
      "img": "assets/img/icons/protestant-gutenberg.jpg"
    },
    {
      "name": "Luther's Ninety-five Theses",
      "title": "Ninety-five questions",
      "text": "In 1517 Martin Luther wrote out points he wanted to debate about the Church. Those questions began the Reformation.",
      "img": "assets/img/icons/protestant-95-theses.jpg"
    },
    {
      "name": "The Wittenberg door",
      "title": "The famous church door",
      "text": "The door in Wittenberg where the Ninety-five Theses were posted, which in that time was the normal way to invite scholars to a debate.",
      "img": "assets/img/icons/protestant-wittenberg.jpg"
    }
  ],
  "muslim": [
    {
      "name": "The Kaaba in Makkah",
      "title": "The house of worship in Makkah",
      "text": "Muslims all over the world turn toward the Kaaba when they pray, so that everyone is facing the same point together.",
      "img": "assets/img/icons/muslim-kaaba.jpg"
    },
    {
      "name": "Qur'an manuscript",
      "title": "The Qur'an",
      "text": "The holy book of Islam, the words revealed to the Prophet Muhammad, peace be upon him. Many people learn to recite it beautifully and some memorise it entirely.",
      "img": "assets/img/icons/muslim-quran.jpg"
    },
    {
      "name": "Dome of the Rock",
      "title": "A treasure of Jerusalem",
      "text": "One of the oldest Islamic buildings in the world, famous for its golden dome and beautiful tilework.",
      "img": "assets/img/icons/muslim-dome-of-rock.jpg"
    },
    {
      "name": "Arabic calligraphy",
      "title": "Writing as art",
      "text": "Because Islamic art does not picture Allah or the prophets, artists turned the words themselves into breathtaking patterns.",
      "img": "assets/img/icons/muslim-calligraphy.jpg"
    }
  ],
  "hindu": [
    {
      "name": "Diya lamps of Diwali",
      "title": "Little lamps of Diwali",
      "text": "Small clay lamps lit at Diwali, welcoming Rama home and celebrating light winning over darkness.",
      "img": "assets/img/icons/hindu-diya.jpg"
    },
    {
      "name": "Nataraja, the cosmic dance",
      "title": "The dance of the universe",
      "text": "Shiva shown dancing inside a circle of flames, a picture of the whole universe moving through time. It is a sacred image, called a murti.",
      "img": "assets/img/icons/hindu-nataraja.jpg"
    }
  ],
  "sikh": [
    {
      "name": "The Golden Temple",
      "title": "Harmandir Sahib",
      "text": "The most beloved gurdwara in the world, with doors on all four sides so that people from every direction are welcome, and langar served to all.",
      "img": "assets/img/icons/sikh-golden-temple.jpg"
    },
    {
      "name": "Guru Granth Sahib",
      "title": "The eternal Guru",
      "text": "The Sikh holy scripture, treated with the greatest love and respect as the living Guru after the ten human Gurus.",
      "img": "assets/img/icons/sikh-granth-sahib.jpg"
    }
  ],
  "jewish": [
    {
      "name": "The Torah scroll",
      "title": "The Torah",
      "text": "Handwritten on parchment by a trained scribe, read aloud in the synagogue with a pointer so that fingers never touch the sacred letters.",
      "img": "assets/img/icons/jewish-torah-scroll.jpg"
    },
    {
      "name": "The Menorah",
      "title": "The lampstand",
      "text": "An ancient seven-branched lamp from the Temple in Jerusalem, and one of the oldest symbols of the Jewish people.",
      "img": "assets/img/icons/jewish-menorah.jpg"
    },
    {
      "name": "The Western Wall",
      "title": "The Kotel",
      "text": "The last standing wall of the ancient Temple courtyard in Jerusalem, where people come to pray and leave written prayers in the cracks.",
      "img": "assets/img/icons/jewish-western-wall.jpg"
    }
  ],
  "buddhist": [
    {
      "name": "The Bodhi tree",
      "title": "The tree of awakening",
      "text": "The kind of fig tree the Buddha sat beneath when he awakened. Descendants of that tree are still cared for today.",
      "img": "assets/img/icons/buddhist-bodhi-tree.jpg"
    },
    {
      "name": "Prayer flags",
      "title": "Flags in the wind",
      "text": "Cloth flags printed with blessings. As the wind moves them, people say the good wishes are carried out over the whole world.",
      "img": "assets/img/icons/buddhist-prayer-flags.jpg"
    }
  ]
};
})();
