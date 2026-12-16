import {render} from 'preact'
import './styles/themes.css'
import './styles/base.css'
import {App} from './app'
import {getTheme,setTheme} from './store/theme'
setTheme(getTheme())
render(<App/>,document.getElementById('app')!)