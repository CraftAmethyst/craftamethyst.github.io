import DefaultTheme from "vitepress/theme";
import Layout from "./Layout.vue";
import Landing from "./components/Landing.vue";
import "./style.css";

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component("landing", Landing);
  },
};
