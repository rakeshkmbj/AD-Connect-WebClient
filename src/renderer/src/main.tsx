import './main.css'


import ReactDOM from 'react-dom/client'
import App from './App'

import { Toaster } from 'react-hot-toast'
import { Provider } from 'react-redux'
import { PersistGate } from 'redux-persist/integration/react'

import { persistor, store } from './Security/store'
import { CheckInternet } from './Component/InternetConnectivity/CheckInternet'


ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <Provider store={store}>
    <PersistGate loading={false} persistor={persistor}>


      {/* <CheckInternet>
        
      </CheckInternet> */}
<App />

      <Toaster />
    </PersistGate>

  </Provider>
)
