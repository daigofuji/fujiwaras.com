import { lazy, StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import { Route, Switch } from 'wouter'

import Analytics from './analytics'
import Home from './home/index'
import NotFound from './not-found/index'

// Each lab is its own chunk, so the home page never downloads three.js or the models.
const Lab001 = lazy(() => import('./lab/001-sagarifuji/index'))
const Lab002 = lazy(() => import('./lab/002-rainbow-swarm/index'))
const Lab003 = lazy(() => import('./lab/003-stage/index'))
const Lab004 = lazy(() => import('./lab/004-blockchain/index'))
const Lab005 = lazy(() => import('./lab/005-force/index'))
const Lab006 = lazy(() => import('./lab/006-swarm/index'))

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Analytics />
    <Suspense fallback={null}>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/lab/001-sagarifuji" component={Lab001} />
        <Route path="/lab/002-rainbow-swarm" component={Lab002} />
        <Route path="/lab/003-stage" component={Lab003} />
        <Route path="/lab/004-blockchain" component={Lab004} />
        <Route path="/lab/005-force" component={Lab005} />
        <Route path="/lab/006-swarm" component={Lab006} />
        <Route component={NotFound} />
      </Switch>
    </Suspense>
  </StrictMode>,
)
