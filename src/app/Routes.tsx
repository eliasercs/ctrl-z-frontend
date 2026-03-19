import { Route, Switch } from "wouter"
import LogIn from "../features/login/pages/LogIn";

export default function Routes() {
    return <Switch>
        <Route path="/" component={LogIn} />
    </Switch>
}