# Creator Studio UI

The first Creator Studio screen is a presentational workspace shell with empty
states for worlds, assets and profile setup. It intentionally disables actions
that do not yet have authenticated API endpoints or a secure upload pipeline.

The component is exported as `CreatorStudio` from its own module and can be
connected to application routing in a later integration change. It does not
create demo metrics, fake uploads or simulated publication success.
