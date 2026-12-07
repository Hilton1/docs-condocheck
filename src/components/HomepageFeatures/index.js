import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

const FeatureList = [
  {
    title: 'Ordens de serviço',
    Svg: require('@site/static/img/undraw_docusaurus_mountain.svg').default,
    description: (
      <>
        O condomínio abre a ordem de serviço com tipo, local, urgência e fotos, e acompanha cada etapa numa linha do tempo até a conclusão.
      </>
    ),
  },
  {
    title: 'Propostas lado a lado',
    Svg: require('@site/static/img/undraw_docusaurus_tree.svg').default,
    description: (
      <>
        Prestadores enviam propostas pelo mural, e a administradora compara valor, prazo e nota antes de transferir a melhor para aprovação.
      </>
    ),
  },
  {
    title: 'Aprovação e avaliação',
    Svg: require('@site/static/img/undraw_docusaurus_react.svg').default,
    description: (
      <>
        O aprovador do condomínio decide, o prestador é avisado pelo WhatsApp e, no fim, recebe uma nota de 1 a 5 que ajuda nas próximas escolhas.
      </>
    ),
  },
];

function Feature({Svg, title, description}) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center">
        <Svg className={styles.featureSvg} role="img" />
      </div>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
