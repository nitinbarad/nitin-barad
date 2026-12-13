import Link from 'next/link';

export default function PrimaryButton({
  href = '/contact-us',
  label,
  variant = 'primary',
  className = '',
  target,
}) {
  const variantClass =
    variant === 'secondary'
      ? 'is-secondary'
      : variant === 'outlined-lime'
      ? 'is-outlined-lime'
      : '';

  const content = (
    <div className="primary-button-flex">
      <div className="primary-button-text-wrap">
        <span className="primary-button-text">{label}</span>
        <span className="primary-button-text-hover" aria-hidden="true">
          {label}
        </span>
      </div>
      <div className="primary-button-arrow-wrapper">
        <div className="primary-button-arrow-wrap">
          <img
            src="/images/arrow-right-up.svg"
            alt=""
            className="primary-button-arrow"
          />
          <img
            src="/images/arrow-right-up.svg"
            alt=""
            className="primary-button-arrow-hover"
          />
        </div>
      </div>
    </div>
  );

  if (href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto:')) {
    return (
      <a
        href={href}
        target={target}
        rel={target === '_blank' ? 'noreferrer' : undefined}
        className={`primary-button w-inline-block ${variantClass} ${className}`.trim()}
      >
        {content}
      </a>
    );
  }

  return (
    <Link
      href={href}
      className={`primary-button w-inline-block ${variantClass} ${className}`.trim()}
    >
      {content}
    </Link>
  );
}
