// templateConfig.js
export const templateMap = {
  1: {
    name: "Modern Resume",
    import: () => import("../data/templates/template1/template1"),
  },
  2: {
    name: "Modern Resume",
    import: () => import("../data/templates/template2/template2"),
  },
  3:{
    name: "Dark Them",
    import :() => import("../data/templates/template3/Template3") 
  },
  4:{
    name: "Dark Them",
    import :() => import("../data/templates/template4/Template4") 
  }
};
