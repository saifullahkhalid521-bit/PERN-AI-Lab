import {Counter , Counter2 ,SecretMessage , GreetingBox , ColorChanger , FixedCounter , DoubleCounter ,AgeCounter , ToggleTheme , ShoppingCart ,ScoreTracker , StepCounter , NotificationBell , TempConverter} from "./practice/week-10/01useState"

import {NameInput , MultipleInputs ,TargerAlert , EmailInput} from "./practice/week-10/02-formHandling"

function App () {
  return (
    <div>
      <Counter/>
      <Counter2/>
      <SecretMessage/>
      <GreetingBox/>
      <ColorChanger/>
      <FixedCounter/>
      <DoubleCounter/>
      <AgeCounter/>
      <ToggleTheme/>
      <ShoppingCart/>
      <ScoreTracker/>
      <StepCounter/>
      <NotificationBell/>
      <TempConverter/>
      <NameInput/>
      <MultipleInputs/>
      <TargerAlert/>
      <EmailInput/>
    </div>
  )
}
export default App;