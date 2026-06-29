import CallToAction from "../components/CallToAction";
import Specials from "../components/Specials";
import CustomersSay from "../components/CustomersSay";
import Chicago from "../components/Chicago";

export default function Homepage() {
  return (
    <main id="main-content">
      <CallToAction />
      <Specials />
      <CustomersSay />
      <Chicago />
    </main>
  );
}
