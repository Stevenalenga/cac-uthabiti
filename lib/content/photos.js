export const photos = {
  network: {
    src: "/cac/DSC07359.jpg",
    alt: "Members of the Network for Women in Childcare gathered at a Collaborative Action for Childcare event",
    position: "center 28%",
  },
  partners: {
    src: "/cac/DSC07100.jpg",
    alt: "Partners standing together in front of the Collaborative Action for Childcare backdrop",
    position: "center 18%",
  },
  celebration: {
    src: "/cac/DSC00017.jpg",
    alt: "Community celebration with children on stage at a childcare convening",
    position: "center 18%",
  },
  convening: {
    src: "/cac/DSC06944.jpg",
    alt: "Partners and members of the Collaborative Action for Childcare gathered in a hall",
    position: "center 32%",
  },
  outreach: {
    src: "/cac/DSC07123.jpg",
    alt: "Community outreach with a caregiver, child, and health partners",
    position: "center 35%",
  },
  champions: {
    src: "/cac/DSC07104.jpg",
    alt: "Childcare champions in conversation at an outdoor Collaborative gathering",
    position: "center 22%",
  },
  speaker: {
    src: "/cac/DSC06980.jpg",
    alt: "A speaker presenting at a Collaborative Action for Childcare convening",
    position: "center 12%",
  },
};

export function photoPosition(photo) {
  return { objectPosition: photo.position || "center 20%" };
}
