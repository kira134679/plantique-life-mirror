import headingDecorationSm from 'assets/images/index/heading-decoration-sm.svg';
import headingDecoration from 'assets/images/index/heading-decoration.svg';

export default function SectionTitle({ title, subTitle, titleId }) {
  return (
    <>
      <picture>
        <source srcSet={headingDecoration} media="(min-width: 992px)" />
        <img src={headingDecorationSm} alt="" />
      </picture>
      <div className="text-center">
        <small className="d-block fw-bold lh-sm fs-8 fs-lg-7 align-middle text-primary noto-serif-tc mb-1 mb-lg-2">
          {subTitle}
        </small>
        <h2 className="fs-3 fs-lg-2 text-neutral-700" id={titleId}>
          {title}
        </h2>
      </div>
      <picture>
        <source srcSet={headingDecoration} media="(min-width: 992px)" />
        <img src={headingDecorationSm} alt="" />
      </picture>
    </>
  );
}
