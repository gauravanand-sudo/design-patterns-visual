import {
  ObserverDiagram, StrategyDiagram, CommandDiagram, FactoryDiagram,
  BuilderDiagram, SingletonDiagram, VisitorDiagram, DecoratorDiagram,
  AdapterDiagram, FacadeDiagram,
} from '@/components/diagrams'
import type { ReactNode } from 'react'

export const diagramMap: Record<string, ReactNode> = {
  observer:  <ObserverDiagram  />,
  strategy:  <StrategyDiagram  />,
  command:   <CommandDiagram   />,
  factory:   <FactoryDiagram   />,
  builder:   <BuilderDiagram   />,
  singleton: <SingletonDiagram />,
  visitor:   <VisitorDiagram   />,
  decorator: <DecoratorDiagram />,
  adapter:   <AdapterDiagram   />,
  facade:    <FacadeDiagram    />,
}
