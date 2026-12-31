import{AutoCounter , TitleChanger , Counter2 , Welcome , AppMessage ,UserTracker , UserProfile , CounterTracker , TemperatureTracker , ShoppingTracker , LoginTracker}from "./practice/week-11/useEffect"

import {CounterTrackerPR , NameTrackerPR , ColorChangerPR , NoDependencyTracker , MountTracker , UserProfileTrackerPR , UserActivityTracker , TimerCleanupPR , WindowSizeTrackerPR} from "./practice/week-11/week11Prac"

import {Parent , Parent1 , MouseTracker , TimeoutTracker , ScrollTracker , NameTracker , ParentCom} from "./practice/week-11/cleanupFnc"

import {FetchUsers , UsersRender , UsersRenderFilter , PostByUser , SearchPosts} from "./practice/week-11/apiDataFetch"

import {FetchUsersLE} from "./practice/week-11/loading_error"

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

      {/* <CounterTrackerPR/> */}
      {/* <NameTrackerPR/> */}
      {/* <ColorChangerPR/> */}
      {/* <NoDependencyTracker/> */}
      {/* <MountTracker/> */}
      {/* <UserProfileTrackerPR/> */}
      {/* <UserActivityTracker/> */}
      {/* <TimerCleanupPR/> */}
      {/* <WindowSizeTrackerPR/> */}

      {/* CleanupFunc */}

      {/* <Parent/> */}
      {/* <Parent1/> */}
      {/* <MouseTracker/> */}
      {/* <TimeoutTracker/> */}
      {/* <ScrollTracker/> */}
      {/* <NameTracker/> */}
      {/* <ParentCom/> */}

      {/*API fecth */}

      {/* <FetchUsers/> */}
      {/* <UsersRender/> */}
      {/* <UsersRenderFilter/> */}
      {/* <PostByUser/> */}
      {/* <SearchPosts/> */}
      
    {/*Loading error */}
    <FetchUsersLE/>

    </div>

  )
}
export default App;
