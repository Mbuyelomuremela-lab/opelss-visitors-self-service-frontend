// `value` must match labs.name in the database exactly (the backend looks it up
// by name), so keep existing spellings. `label` is what visitors see.
export const LABS = [
  { value: "Lentheng Teacher Centre", label: "Lentheng Teacher Centre", province: "Gauteng" },
  { value: "Mmakau Teacher Centre", label: "Mmakau Teacher Centre", province: "Gauteng" },
  { value: "Soshanguve Teacher Centre", label: "Soshanguve Teacher Centre", province: "Gauteng" },

  { value: "Lusikisiki Teacher Centre", label: "Lusikisiki Teacher Centre", province: "Eastern Cape" },
  { value: "Mdantsane Teacher Centre", label: "Mdantsane Teacher Centre", province: "Eastern Cape" },
  { value: "Sterkspruit Teacher Centre", label: "Sterkspruit Teacher Centre", province: "Eastern Cape" },

  { value: "Amajuba Teacher Centre", label: "Amajuba Teacher Centre", province: "KwaZulu-Natal" },
  { value: "Bangizwe Teacher Centre", label: "Bangizwe Teacher Centre", province: "KwaZulu-Natal" },
  { value: "Chartswoth Teacher Centre", label: "Chartswoth Teacher Centre", province: "KwaZulu-Natal" },
  { value: "Jolivet Teacher Centre", label: "Jolivet Teacher Centre", province: "KwaZulu-Natal" },
  { value: "Jozini Teacher Centre", label: "Jozini Teacher Centre", province: "KwaZulu-Natal" },
  { value: "Khanyanjalo Teacher Centre", label: "Khanyanjalo Teacher Centre", province: "KwaZulu-Natal" },
  { value: "Maphumulo Teacher Centre", label: "Maphumulo Teacher Centre", province: "KwaZulu-Natal" },
  { value: "Masakhuxolo Teacher Centre", label: "Masakhuxolo Teacher Centre", province: "KwaZulu-Natal" },
  { value: "Ndwendwe Teacher Centre", label: "Ndwendwe Teacher Centre", province: "KwaZulu-Natal" },
  { value: "Pheonix Teacher Centre", label: "Pheonix Teacher Centre", province: "KwaZulu-Natal" },
  { value: "Phungashe Teacher Center", label: "Phungashe Teacher Centre", province: "KwaZulu-Natal" },
  { value: "Tugela Ferry Teacher Centre", label: "Tugela Ferry Teacher Centre", province: "KwaZulu-Natal" },
  { value: "Umzinyathi Teacher Centre", label: "Umzinyathi Teacher Centre", province: "KwaZulu-Natal" },

  { value: "Seshego Teacher Centre", label: "Seshego Teacher Centre", province: "Limpopo" },
  { value: "Tivumbeni Teacher Centre", label: "Tivumbeni Teacher Centre", province: "Limpopo" },

  { value: "BushBuckridge Teacher Centre", label: "BushBuckridge Teacher Centre", province: "Mpumalanga" },
  { value: "Mbhudula Teacher Centre", label: "Mbhudula Teacher Centre", province: "Mpumalanga" },
  { value: "Mkhuhlu Teacher Centre", label: "Mkhuhlu Teacher Centre", province: "Mpumalanga" },
  { value: "Shongwe Teacher Centre", label: "Shongwe Teacher Centre", province: "Mpumalanga" },

  { value: "Kediemetse Teacher Centre", label: "Kediemetse Teacher Centre", province: "North West" },
  { value: "Mokatsane Teacher Centre", label: "Mokatsane Teacher Centre", province: "North West" },
  { value: "Rustenburg Teacher Centre", label: "Rustenburg Teacher Centre", province: "North West" },
  { value: "Vuselela Teacher Centre", label: "Vuselela Teacher Centre", province: "North West" },
];

export const LABS_BY_PROVINCE = LABS.reduce((groups, lab) => {
  (groups[lab.province] ??= []).push(lab);
  return groups;
}, {});

export function labLabel(value) {
  return LABS.find((lab) => lab.value === value)?.label ?? value;
}
