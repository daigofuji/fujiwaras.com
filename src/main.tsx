import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Route, Switch } from 'wouter'

import Analytics from './analytics'
import Home from './home/index'
import Lab001 from './lab/001-sagarifuji/index'
import Lab002 from './lab/002-rainbow-swarm/index'
import Lab003 from './lab/003-stage/index'
import Lab004 from './lab/004-blockchain/index'
import Lab005 from './lab/005-force/index'
import NotFound from './not-found/index'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Analytics />
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/lab/001-sagarifuji" component={Lab001} />
      <Route path="/lab/002-rainbow-swarm" component={Lab002} />
      <Route path="/lab/003-stage" component={Lab003} />
      <Route path="/lab/004-blockchain" component={Lab004} />
      <Route path="/lab/005-force" component={Lab005} />
      <Route component={NotFound} />
    </Switch>
  </StrictMode>,
)
