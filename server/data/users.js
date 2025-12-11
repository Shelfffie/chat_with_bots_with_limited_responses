export const users = [
  {
    name: "Anaisha Saha",
    gender: "female",
    country: "India",
    city: "Rajahmundry",
    picture: {
      medium: "https://randomuser.me/api/portraits/med/women/10.jpg",
      thumbnail: "https://randomuser.me/api/portraits/thumb/women/10.jpg",
    },
  },
  {
    name: "Jesse Pelto",
    gender: "male",
    country: "Finland",
    city: "Harjavalta",
    picture: {
      medium: "https://randomuser.me/api/portraits/med/men/23.jpg",
      thumbnail: "https://randomuser.me/api/portraits/thumb/men/23.jpg",
    },
  },
  {
    name: "Liam Havik",
    gender: "male",
    country: "Norway",
    city: "Finnestad",
    picture: {
      medium: "https://randomuser.me/api/portraits/med/men/39.jpg",
      thumbnail: "https://randomuser.me/api/portraits/thumb/men/39.jpg",
    },
  },
  {
    name: "Amrita Sluijter",
    gender: "female",
    country: "Netherlands",
    city: "Kommerzijl",
    picture: {
      medium: "https://randomuser.me/api/portraits/med/women/0.jpg",
      thumbnail: "https://randomuser.me/api/portraits/thumb/women/0.jpg",
    },
  },
  {
    name: "Lueli Castro",
    gender: "female",
    country: "Brazil",
    city: "São Lourenço da Mata",
    picture: {
      medium: "https://randomuser.me/api/portraits/med/women/6.jpg",
      thumbnail: "https://randomuser.me/api/portraits/thumb/women/6.jpg",
    },
  },
];

export const getUsers = async (req, res) => {
  try {
    res.json(users);
  } catch (error) {
    res.status(500).json({ "Server error": error, error: error.message });
  }
};
