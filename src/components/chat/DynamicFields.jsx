import React from 'react';
import { useChat } from '../../contexts/ChatContext';
import { CHAT_MODES } from '../../constants';

const Field = ({ label, children, size = 'normal' }) => {
  const flexStyles = {
    normal: { flex: 1, minWidth: `calc(120px * var(--scale))` },
    large: { flex: 2, minWidth: `calc(200px * var(--scale))` },
    small: { flex: '0 0 auto', minWidth: `calc(100px * var(--scale))` },
  };

  const fieldStyles = {
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--space-xs)',
    ...flexStyles[size],
  };

  const labelStyles = {
    fontSize: 'var(--font-size-xs)',
    fontWeight: 'var(--font-weight-semibold)',
    color: 'var(--color-text-tertiary)',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  };

  return (
    <div style={fieldStyles}>
      <label style={labelStyles}>{label}</label>
      {children}
    </div>
  );
};

const Input = ({ type = 'text', placeholder, ...props }) => {
  const { currentMode } = useChat();

  const getModeColor = () => {
    switch (currentMode) {
      case CHAT_MODES.FLIGHTS:
        return 'var(--mode-flights)';
      case CHAT_MODES.STAYS:
        return 'var(--mode-stays)';
      case CHAT_MODES.EXPERIENCES:
        return 'var(--mode-experiences)';
      default:
        return 'var(--color-accent)';
    }
  };

  const getModeLightColor = () => {
    switch (currentMode) {
      case CHAT_MODES.FLIGHTS:
        return 'var(--mode-flights-light)';
      case CHAT_MODES.STAYS:
        return 'var(--mode-stays-light)';
      case CHAT_MODES.EXPERIENCES:
        return 'var(--mode-experiences-light)';
      default:
        return 'var(--color-accent-light)';
    }
  };

  const inputStyles = {
    backgroundColor: 'var(--color-bg-primary)',
    border: '1px solid var(--color-border)',
    borderRadius: 'var(--radius-md)',
    padding: 'var(--space-sm) var(--space-md)',
    fontSize: 'var(--font-size-sm)',
    color: 'var(--color-text-primary)',
    outline: 'none',
    transition: 'border-color var(--transition-fast), box-shadow var(--transition-fast)',
    width: '100%',
    minHeight: `calc(40px * var(--scale))`,
    fontFamily: 'inherit',
  };

  const handleFocus = e => {
    e.target.style.borderColor = getModeColor();
    e.target.style.boxShadow = `0 0 0 calc(2px * var(--scale)) ${getModeLightColor()}`;
  };

  const handleBlur = e => {
    e.target.style.borderColor = 'var(--color-border)';
    e.target.style.boxShadow = 'none';
  };

  if (type === 'select') {
    return <select style={inputStyles} onFocus={handleFocus} onBlur={handleBlur} {...props} />;
  }

  return (
    <input
      type={type}
      placeholder={placeholder}
      style={inputStyles}
      onFocus={handleFocus}
      onBlur={handleBlur}
      {...props}
    />
  );
};

const FlightFields = () => (
  <>
    <Field label="From">
      <Input type="text" placeholder="Origin city" aria-label="Origin city" />
    </Field>
    <Field label="To">
      <Input type="text" placeholder="Destination" aria-label="Destination" />
    </Field>
    <Field label="Depart">
      <Input type="date" aria-label="Departure date" />
    </Field>
    <Field label="Return">
      <Input type="date" aria-label="Return date" />
    </Field>
    <Field label="Travelers" size="small">
      <Input type="select" aria-label="Number of passengers">
        <option value="1">1 Passenger</option>
        <option value="2">2 Passengers</option>
        <option value="3">3 Passengers</option>
        <option value="4">4+ Passengers</option>
      </Input>
    </Field>
  </>
);

const StayFields = () => (
  <>
    <Field label="Location" size="large">
      <Input type="text" placeholder="Where are you going?" aria-label="Location" />
    </Field>
    <Field label="Check in">
      <Input type="date" aria-label="Check in date" />
    </Field>
    <Field label="Check out">
      <Input type="date" aria-label="Check out date" />
    </Field>
    <Field label="Guests" size="small">
      <Input type="select" aria-label="Number of guests">
        <option value="1">1 Guest</option>
        <option value="2">2 Guests</option>
        <option value="family">Family (3-4)</option>
        <option value="group">Group (5+)</option>
      </Input>
    </Field>
  </>
);

const ExperienceFields = () => (
  <>
    <Field label="Destination" size="large">
      <Input type="text" placeholder="City or region" aria-label="Destination" />
    </Field>
    <Field label="Date">
      <Input type="date" aria-label="Experience date" />
    </Field>
    <Field label="Category">
      <Input type="select" aria-label="Activity category">
        <option value="all">All Activities</option>
        <option value="tours">Tours & Sightseeing</option>
        <option value="food">Food & Dining</option>
        <option value="adventure">Adventure</option>
        <option value="wellness">Wellness</option>
        <option value="nightlife">Nightlife</option>
      </Input>
    </Field>
    <Field label="Group Size" size="small">
      <Input type="select" aria-label="Group size">
        <option value="solo">Just me</option>
        <option value="couple">Couple</option>
        <option value="small">Small group</option>
        <option value="large">Large group</option>
      </Input>
    </Field>
  </>
);

const DynamicFields = () => {
  const { currentMode } = useChat();

  if (currentMode === CHAT_MODES.CHAT) return null;

  const containerStyles = {
    display: 'flex',
    gap: 'var(--space-sm)',
    padding: 'var(--space-md) 0',
    margin: 'var(--space-md) 0',
    borderTop: '1px solid var(--color-border)',
    borderBottom: '1px solid var(--color-border)',
    animation: 'fadeIn 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    flexWrap: 'wrap',
  };

  const renderFields = () => {
    switch (currentMode) {
      case CHAT_MODES.FLIGHTS:
        return <FlightFields />;
      case CHAT_MODES.STAYS:
        return <StayFields />;
      case CHAT_MODES.EXPERIENCES:
        return <ExperienceFields />;
      default:
        return null;
    }
  };

  return (
    <div style={containerStyles} data-active={currentMode}>
      {renderFields()}
    </div>
  );
};

export default DynamicFields;
