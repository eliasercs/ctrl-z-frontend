import { Route, Switch } from "wouter"
import LogIn from "../features/login/pages/LogIn";
import Publish from "../features/publish/pages/Publish";
import Settings from "../features/settings/pages/Settings";

export default function Routes() {
    return <Switch>
        <Route path="/" component={LogIn} />
        <Route path="/publish" component={Publish} />
        <Route path="/settings" component={Settings} />
    </Switch>
}