import{AutoCounter , TitleChanger , Counter2 , Welcome , AppMessage ,UserTracker , UserProfile , CounterTracker , TemperatureTracker , ShoppingTracker , LoginTracker}from "./practice/week-11/useEffect"

import {CounterTrackerPR , NameTrackerPR , ColorChangerPR , NoDependencyTracker , MountTracker , UserProfileTrackerPR , UserActivityTracker} from "./practice/week-11/week11Prac"

function App () {
  return (
    <div>
      {/* <AutoCounter/> */}
      <TitleChanger/>
      <Counter2/>
      <Welcome/>
      <AppMessage/>
      <UserTracker/>
      <UserProfile/>
      <CounterTracker/>
      <TemperatureTracker/>
      <ShoppingTracker/>
      <LoginTracker/>

      {/* Practice code */}

      <CounterTrackerPR/>
      <NameTrackerPR/>
      <ColorChangerPR/>
      <NoDependencyTracker/>
      <MountTracker/>
      <UserProfileTrackerPR/>
      <UserActivityTracker/>
    </div>
  )
}
export default App;
