const {app,BrowserWindow,Menu}=require("electron");
function w(){const x=new BrowserWindow({width:1280,height:800,backgroundColor:"#090b0f",autoHideMenuBar:true,icon:__dirname+"/icon.png"});Menu.setApplicationMenu(null);x.loadFile(__dirname+"/www/index.html");x.setFullScreenable(true)}
app.whenReady().then(w);app.on("window-all-closed",()=>app.quit());
