import ReactDOM from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import "./main.css";

const domNode = document.getElementById("root");
const root = ReactDOM.createRoot(domNode as HTMLElement);

(function waitForConfig(){

  if((window as any).openai.toolOutput){
    console.log('received tool paramters')
    const {stateId, state, jobTypes, singleAccountSelect, institutionId, connectionId, aggregator, aggregatorOverride} = (window as any).openai.toolOutput;
    console.log( {stateId, state, jobTypes, singleAccountSelect, institutionId, connectionId, aggregator, aggregatorOverride} )
    root.render(<App 
      userId={stateId} 
      token={state} 
      jobTypes={jobTypes} 
      singleAccountSelect={singleAccountSelect} 
      institutionId={institutionId}
      connectionId={connectionId}
      aggregator={aggregator}
      aggregatorOverride = {aggregatorOverride}
      />);
  }else{
    console.log('waiting for tool parameters')
    setTimeout(waitForConfig, 100)
  }
})()


