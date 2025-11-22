import './App.css';

function App() {
  return (
    <div className="App">
        <div id="main-content">
          <p style={{textAlign: 'center'}}>For this problem, I decided to use React.</p>
          <br></br>
          <p>How the framework was installed: I ran <code>npx create-react-app cps-530-problem-2</code></p>
          <br></br>
          <p>
            How the page was built: By running this command, a default landing page was already build, 
            since a lot of React is like writing HTML it didn't take long to rewrite this page 
          </p>
          <br></br>
          <p>          
            Difficulties: I had one small trouble which was running the install command because 
            I previously installed create-react-app. I followed the docs and uninstalled it, and allowed 
            npx to use the latest version. The reason why I chose React as my framework is because I knew 
            it'd be easy to deploy. React pages are client side so I wouldn't need a VPS to host it and
            there are many free static hosting services such as Github, not to mention they provide a free
            subdomain. Hence I was able to save a lot of headache for myself.  
          </p>
        </div>        
    </div>
  );
}

export default App;
