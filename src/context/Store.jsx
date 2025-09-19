import { createContext } from "react";

const Store = createContext()


const StoreProvider = ({children}) =>{
    return(
        <Store.Provider>
            {children}
        </Store.Provider>
    )

}

export {Store,StoreProvider}