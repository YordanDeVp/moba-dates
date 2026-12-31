-- Esquema de referencia para una base vacía. Ejecutar como una transacción.
BEGIN;
CREATE EXTENSION IF NOT EXISTS btree_gist;

CREATE TABLE hero_classes (
    id integer PRIMARY KEY,
    hero_id integer NOT NULL,
    class_id integer NOT NULL
);

CREATE TABLE game_options (
    id integer PRIMARY KEY,
    category text NOT NULL,
    name text NOT NULL
);

CREATE TABLE game_ranks (
    id integer PRIMARY KEY,
    name text NOT NULL,
    position smallint NOT NULL
);

CREATE TABLE preferred_genders (
    id uuid PRIMARY KEY,
    preference_id uuid NOT NULL,
    gender text NOT NULL
);

CREATE TABLE preferred_relationship_types (
    id uuid PRIMARY KEY,
    preference_id uuid NOT NULL,
    relationship_type text NOT NULL
);

CREATE TABLE profile_images (
    id uuid PRIMARY KEY,
    profile_id uuid NOT NULL,
    cloudinary_id text NOT NULL,
    position smallint NOT NULL
);

CREATE TABLE profile_game_choices (
    id uuid PRIMARY KEY,
    profile_id uuid NOT NULL,
    option_id integer NOT NULL,
    position smallint NOT NULL
);

CREATE TABLE availability (
    id uuid PRIMARY KEY,
    profile_id uuid NOT NULL,
    weekday smallint NOT NULL,
    start_time time NOT NULL,
    duration_minutes integer NOT NULL
);

CREATE TABLE preferred_game_choices (
    id uuid PRIMARY KEY,
    preference_id uuid NOT NULL,
    option_id integer NOT NULL
);

CREATE TABLE auth_identities (
    id uuid PRIMARY KEY,
    user_id uuid NOT NULL,
    provider text NOT NULL,
    external_id text NOT NULL
);

CREATE TABLE profiles (
    id uuid PRIMARY KEY,
    user_id uuid NOT NULL,
    display_name text,
    gender text,
    country_code text,
    relationship_type text,
    bio text,
    avatar text,
    current_rank_id integer,
    peak_rank_id integer,
    server text,
    play_style text,
    discover_status text NOT NULL
);

CREATE TABLE preferences (
    id uuid PRIMARY KEY,
    user_id uuid NOT NULL,
    min_age smallint,
    max_age smallint,
    search_country text,
    min_rank_id integer,
    max_rank_id integer,
    filter_by_schedule boolean NOT NULL,
    plus_filters_active boolean NOT NULL
);

CREATE TABLE users (
    id uuid PRIMARY KEY,
    birth_date date,
    adult_confirmed_at timestamptz,
    time_zone text,
    account_status text NOT NULL,
    deactivated_at timestamptz,
    delete_at timestamptz,
    created_at timestamptz NOT NULL
);

CREATE TABLE daily_like_periods (
    id uuid PRIMARY KEY,
    user_id uuid NOT NULL,
    starts_at timestamptz NOT NULL,
    ends_at timestamptz NOT NULL
);

CREATE TABLE blocks (
    id uuid PRIMARY KEY,
    blocker_id uuid NOT NULL,
    blocked_id uuid NOT NULL,
    created_at timestamptz NOT NULL,
    removed_at timestamptz
);

CREATE TABLE subscriptions (
    id uuid PRIMARY KEY,
    user_id uuid NOT NULL,
    polar_id text NOT NULL,
    status text NOT NULL,
    auto_renew boolean NOT NULL,
    restored_days integer NOT NULL
);

CREATE TABLE purchases (
    id uuid PRIMARY KEY,
    user_id uuid NOT NULL,
    polar_id text NOT NULL,
    benefit text NOT NULL,
    quantity integer NOT NULL,
    purchased_at timestamptz NOT NULL
);

CREATE TABLE swipes (
    id uuid PRIMARY KEY,
    sender_id uuid NOT NULL,
    recipient_id uuid NOT NULL,
    action text NOT NULL,
    created_at timestamptz NOT NULL,
    cancelled_at timestamptz,
    cancel_reason text,
    match_id uuid,
    benefit_use_id uuid
);

CREATE TABLE matches (
    id uuid PRIMARY KEY,
    user_a_id uuid NOT NULL,
    user_b_id uuid NOT NULL,
    created_at timestamptz NOT NULL,
    closed_at timestamptz,
    close_reason text
);

CREATE TABLE appeals (
    id uuid PRIMARY KEY,
    user_id uuid NOT NULL,
    decision text NOT NULL,
    status text NOT NULL,
    age_check_result boolean,
    resolution text
);

CREATE TABLE subscription_periods (
    id uuid PRIMARY KEY,
    subscription_id uuid NOT NULL,
    starts_at timestamptz NOT NULL,
    ends_at timestamptz NOT NULL
);

CREATE TABLE benefit_uses (
    id uuid PRIMARY KEY,
    purchase_id uuid,
    allowance_id uuid,
    used_at timestamptz NOT NULL
);

CREATE TABLE notifications (
    id uuid PRIMARY KEY,
    match_recipient_id uuid,
    swipe_id uuid,
    match_id uuid,
    message_id uuid,
    created_at timestamptz NOT NULL,
    read_at timestamptz
);

CREATE TABLE conversations (
    id uuid PRIMARY KEY,
    match_id uuid NOT NULL,
    created_at timestamptz NOT NULL
);

CREATE TABLE reports (
    id uuid PRIMARY KEY,
    reporter_id uuid NOT NULL,
    target_id uuid NOT NULL,
    moderator_id uuid,
    reason_id integer NOT NULL,
    comment text,
    status text NOT NULL,
    resolution text,
    created_at timestamptz NOT NULL,
    resolved_at timestamptz
);

CREATE TABLE report_reasons (
    id integer PRIMARY KEY,
    code text NOT NULL,
    label text NOT NULL
);

CREATE TABLE plus_allowances (
    id uuid PRIMARY KEY,
    period_id uuid NOT NULL,
    benefit text NOT NULL,
    starts_at timestamptz NOT NULL,
    ends_at timestamptz NOT NULL,
    quantity integer NOT NULL
);

CREATE TABLE messages (
    id uuid PRIMARY KEY,
    conversation_id uuid NOT NULL,
    author_id uuid NOT NULL,
    body text,
    cloudinary_id text,
    sent_at timestamptz NOT NULL
);

CREATE TABLE game_sessions (
    id uuid PRIMARY KEY,
    conversation_id uuid NOT NULL,
    proposer_id uuid NOT NULL,
    scheduled_for timestamptz NOT NULL,
    proposed_at timestamptz NOT NULL,
    confirmed_at timestamptz
);

CREATE TABLE moderator_access_log (
    id uuid PRIMARY KEY,
    moderator_id uuid NOT NULL,
    conversation_id uuid NOT NULL,
    reason text NOT NULL,
    accessed_at timestamptz NOT NULL
);

CREATE TABLE report_evidence (
    id uuid PRIMARY KEY,
    report_id uuid NOT NULL,
    kind text NOT NULL,
    body text,
    cloudinary_id text,
    captured_at timestamptz NOT NULL
);

ALTER TABLE hero_classes ADD FOREIGN KEY (hero_id) REFERENCES game_options(id);
ALTER TABLE hero_classes ADD FOREIGN KEY (class_id) REFERENCES game_options(id);
ALTER TABLE profile_game_choices ADD FOREIGN KEY (option_id) REFERENCES game_options(id);
ALTER TABLE preferred_game_choices ADD FOREIGN KEY (option_id) REFERENCES game_options(id);
ALTER TABLE profile_images ADD FOREIGN KEY (profile_id) REFERENCES profiles(id);
ALTER TABLE profile_game_choices ADD FOREIGN KEY (profile_id) REFERENCES profiles(id);
ALTER TABLE availability ADD FOREIGN KEY (profile_id) REFERENCES profiles(id);
ALTER TABLE profiles ADD FOREIGN KEY (current_rank_id) REFERENCES game_ranks(id);
ALTER TABLE profiles ADD FOREIGN KEY (peak_rank_id) REFERENCES game_ranks(id);
ALTER TABLE preferences ADD FOREIGN KEY (min_rank_id) REFERENCES game_ranks(id);
ALTER TABLE preferences ADD FOREIGN KEY (max_rank_id) REFERENCES game_ranks(id);
ALTER TABLE preferred_game_choices ADD FOREIGN KEY (preference_id) REFERENCES preferences(id);
ALTER TABLE preferred_genders ADD FOREIGN KEY (preference_id) REFERENCES preferences(id);
ALTER TABLE preferred_relationship_types ADD FOREIGN KEY (preference_id) REFERENCES preferences(id);
ALTER TABLE auth_identities ADD FOREIGN KEY (user_id) REFERENCES users(id);
ALTER TABLE profiles ADD FOREIGN KEY (user_id) REFERENCES users(id);
ALTER TABLE preferences ADD FOREIGN KEY (user_id) REFERENCES users(id);
ALTER TABLE daily_like_periods ADD FOREIGN KEY (user_id) REFERENCES users(id);
ALTER TABLE blocks ADD FOREIGN KEY (blocker_id) REFERENCES users(id);
ALTER TABLE blocks ADD FOREIGN KEY (blocked_id) REFERENCES users(id);
ALTER TABLE subscriptions ADD FOREIGN KEY (user_id) REFERENCES users(id);
ALTER TABLE purchases ADD FOREIGN KEY (user_id) REFERENCES users(id);
ALTER TABLE swipes ADD FOREIGN KEY (sender_id) REFERENCES users(id);
ALTER TABLE swipes ADD FOREIGN KEY (recipient_id) REFERENCES users(id);
ALTER TABLE matches ADD FOREIGN KEY (user_a_id) REFERENCES users(id);
ALTER TABLE matches ADD FOREIGN KEY (user_b_id) REFERENCES users(id);
ALTER TABLE appeals ADD FOREIGN KEY (user_id) REFERENCES users(id);
ALTER TABLE reports ADD FOREIGN KEY (reporter_id) REFERENCES users(id);
ALTER TABLE reports ADD FOREIGN KEY (target_id) REFERENCES users(id);
ALTER TABLE reports ADD FOREIGN KEY (moderator_id) REFERENCES users(id);
ALTER TABLE subscription_periods ADD FOREIGN KEY (subscription_id) REFERENCES subscriptions(id);
ALTER TABLE plus_allowances ADD FOREIGN KEY (period_id) REFERENCES subscription_periods(id);
ALTER TABLE benefit_uses ADD FOREIGN KEY (purchase_id) REFERENCES purchases(id);
ALTER TABLE benefit_uses ADD FOREIGN KEY (allowance_id) REFERENCES plus_allowances(id);
ALTER TABLE swipes ADD FOREIGN KEY (benefit_use_id) REFERENCES benefit_uses(id);
ALTER TABLE swipes ADD FOREIGN KEY (match_id) REFERENCES matches(id);
ALTER TABLE conversations ADD FOREIGN KEY (match_id) REFERENCES matches(id);
ALTER TABLE messages ADD FOREIGN KEY (conversation_id) REFERENCES conversations(id) ON DELETE CASCADE;
ALTER TABLE game_sessions ADD FOREIGN KEY (conversation_id) REFERENCES conversations(id) ON DELETE CASCADE;
ALTER TABLE report_evidence ADD FOREIGN KEY (report_id) REFERENCES reports(id);
ALTER TABLE reports ADD FOREIGN KEY (reason_id) REFERENCES report_reasons(id);
ALTER TABLE messages ADD FOREIGN KEY (author_id) REFERENCES users(id);
ALTER TABLE game_sessions ADD FOREIGN KEY (proposer_id) REFERENCES users(id);
ALTER TABLE moderator_access_log ADD FOREIGN KEY (moderator_id) REFERENCES users(id);
ALTER TABLE notifications ADD FOREIGN KEY (match_recipient_id) REFERENCES users(id) ON DELETE CASCADE;
ALTER TABLE notifications ADD FOREIGN KEY (swipe_id) REFERENCES swipes(id) ON DELETE CASCADE;
ALTER TABLE notifications ADD FOREIGN KEY (match_id) REFERENCES matches(id) ON DELETE CASCADE;
ALTER TABLE notifications ADD FOREIGN KEY (message_id) REFERENCES messages(id) ON DELETE CASCADE;

ALTER TABLE auth_identities ADD UNIQUE (provider,external_id);
ALTER TABLE auth_identities ADD UNIQUE (user_id,provider);
ALTER TABLE profiles ADD UNIQUE (user_id);
ALTER TABLE preferences ADD UNIQUE (user_id);
ALTER TABLE game_ranks ADD UNIQUE (name);
ALTER TABLE game_ranks ADD UNIQUE (position);
ALTER TABLE game_options ADD UNIQUE (category,name);
ALTER TABLE hero_classes ADD UNIQUE (hero_id,class_id);
ALTER TABLE profile_game_choices ADD UNIQUE (profile_id,option_id);
ALTER TABLE preferred_game_choices ADD UNIQUE (preference_id,option_id);
ALTER TABLE preferred_genders ADD UNIQUE (preference_id,gender);
ALTER TABLE preferred_relationship_types ADD UNIQUE (preference_id,relationship_type);
ALTER TABLE conversations ADD UNIQUE (match_id);
ALTER TABLE report_reasons ADD UNIQUE (code);
ALTER TABLE subscriptions ADD UNIQUE (polar_id);
ALTER TABLE purchases ADD UNIQUE (polar_id);
ALTER TABLE notifications ADD UNIQUE (swipe_id);
ALTER TABLE notifications ADD UNIQUE (match_recipient_id,match_id);
ALTER TABLE notifications ADD UNIQUE (message_id);
ALTER TABLE notifications ADD CHECK (num_nonnulls(swipe_id,match_id,message_id)=1);
ALTER TABLE benefit_uses ADD CHECK (num_nonnulls(purchase_id,allowance_id)=1);
ALTER TABLE matches ADD CHECK (user_a_id<user_b_id);
CREATE UNIQUE INDEX active_pair ON matches(user_a_id,user_b_id) WHERE closed_at IS NULL;
CREATE INDEX inbox ON notifications(match_recipient_id, created_at DESC, id DESC);
CREATE INDEX unread ON notifications(match_recipient_id) WHERE read_at IS NULL;

ALTER TABLE game_options ADD CHECK (category IN ('hero', 'role', 'position', 'mode'));
ALTER TABLE profile_images ADD UNIQUE (profile_id, position);
ALTER TABLE profile_images ADD CHECK (position BETWEEN 1 AND 5);
ALTER TABLE profile_game_choices ADD CHECK (position > 0);
ALTER TABLE availability ADD CHECK (
    weekday BETWEEN 1 AND 7 AND start_time < TIME '24:00'
    AND duration_minutes BETWEEN 1 AND 10080
);
ALTER TABLE preferences ADD CHECK (
    min_age >= 18 AND max_age >= 18 AND min_age <= max_age
);
ALTER TABLE daily_like_periods ADD CHECK (starts_at < ends_at);
ALTER TABLE daily_like_periods ADD EXCLUDE USING gist (
    user_id WITH =, tstzrange(starts_at, ends_at, '[)') WITH &&
);
ALTER TABLE blocks ADD CHECK (blocker_id <> blocked_id);
CREATE UNIQUE INDEX active_block ON blocks(blocker_id, blocked_id) WHERE removed_at IS NULL;
ALTER TABLE swipes ADD CHECK (sender_id <> recipient_id);
ALTER TABLE swipes ADD CHECK (action IN ('like', 'super_like', 'pass'));
CREATE UNIQUE INDEX active_like ON swipes(sender_id, recipient_id)
    WHERE action IN ('like', 'super_like') AND cancelled_at IS NULL AND match_id IS NULL;
ALTER TABLE purchases ADD CHECK (quantity > 0);
ALTER TABLE plus_allowances ADD CHECK (quantity > 0 AND starts_at < ends_at);
ALTER TABLE subscription_periods ADD CHECK (starts_at < ends_at);
ALTER TABLE messages ADD CHECK (
    coalesce(body ~ '[^[:space:]]', false) OR coalesce(cloudinary_id ~ '[^[:space:]]', false)
);
ALTER TABLE notifications ADD CHECK ((match_id IS NULL) = (match_recipient_id IS NULL));
ALTER TABLE notifications ADD CHECK (read_at >= created_at);

-- Una opción no puede cambiar de categoría después de ser referenciada.
CREATE FUNCTION guard_option_category() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
    IF NEW.category <> OLD.category THEN
        RAISE EXCEPTION 'La categoría de una opción es inmutable' USING ERRCODE = '23514';
    END IF;
    RETURN NEW;
END;
$$;
CREATE TRIGGER option_category BEFORE UPDATE OF category ON game_options
    FOR EACH ROW EXECUTE FUNCTION guard_option_category();

CREATE FUNCTION validate_hero_class() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
    IF NOT EXISTS (SELECT FROM game_options WHERE id = NEW.hero_id AND category = 'hero')
       OR NOT EXISTS (SELECT FROM game_options WHERE id = NEW.class_id AND category = 'role') THEN
        RAISE EXCEPTION 'Se requiere un héroe y un rol' USING ERRCODE = '23514';
    END IF;
    RETURN NEW;
END;
$$;
CREATE TRIGGER hero_class_categories BEFORE INSERT OR UPDATE ON hero_classes
    FOR EACH ROW EXECUTE FUNCTION validate_hero_class();

-- La categoría se obtiene del catálogo. El bloqueo serializa ediciones del mismo perfil.
CREATE FUNCTION validate_game_position() RETURNS trigger LANGUAGE plpgsql AS $$
DECLARE
    option_category text;
BEGIN
    PERFORM 1 FROM profiles WHERE id = NEW.profile_id FOR UPDATE;
    SELECT category INTO option_category FROM game_options WHERE id = NEW.option_id;
    IF EXISTS (
        SELECT FROM profile_game_choices c JOIN game_options o ON o.id = c.option_id
        WHERE c.profile_id = NEW.profile_id AND c.position = NEW.position
          AND o.category = option_category AND c.id <> NEW.id
    ) THEN
        RAISE EXCEPTION 'Posición ocupada en la categoría' USING ERRCODE = '23505';
    END IF;
    RETURN NEW;
END;
$$;
CREATE TRIGGER game_position BEFORE INSERT OR UPDATE ON profile_game_choices
    FOR EACH ROW EXECUTE FUNCTION validate_game_position();

CREATE FUNCTION validate_participant() RETURNS trigger LANGUAGE plpgsql AS $$
DECLARE
    participant uuid;
BEGIN
    IF TG_TABLE_NAME = 'messages' THEN
        participant := NEW.author_id;
    ELSE
        participant := NEW.proposer_id;
    END IF;
    IF NOT EXISTS (
        SELECT FROM conversations c JOIN matches m ON m.id = c.match_id
        WHERE c.id = NEW.conversation_id AND m.closed_at IS NULL
          AND participant IN (m.user_a_id, m.user_b_id)
    ) THEN
        RAISE EXCEPTION 'Participante ajeno al match abierto' USING ERRCODE = '23514';
    END IF;
    RETURN NEW;
END;
$$;
CREATE TRIGGER message_author BEFORE INSERT OR UPDATE OF author_id, conversation_id ON messages
    FOR EACH ROW EXECUTE FUNCTION validate_participant();
CREATE TRIGGER session_proposer BEFORE INSERT OR UPDATE OF proposer_id, conversation_id ON game_sessions
    FOR EACH ROW EXECUTE FUNCTION validate_participant();

CREATE FUNCTION validate_notification() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
    IF NEW.match_id IS NOT NULL AND NOT EXISTS (
        SELECT FROM matches WHERE id = NEW.match_id AND closed_at IS NULL
        AND NEW.match_recipient_id IN (user_a_id, user_b_id)
    ) THEN
        RAISE EXCEPTION 'Destinatario ajeno al match abierto' USING ERRCODE = '23514';
    END IF;
    IF NEW.swipe_id IS NOT NULL AND NOT EXISTS (
        SELECT FROM swipes WHERE id = NEW.swipe_id AND action IN ('like', 'super_like')
          AND cancelled_at IS NULL AND match_id IS NULL
    ) THEN
        RAISE EXCEPTION 'El aviso requiere un like pendiente' USING ERRCODE = '23514';
    END IF;
    RETURN NEW;
END;
$$;
CREATE TRIGGER notification_event BEFORE INSERT OR UPDATE OF swipe_id, match_id, match_recipient_id
    ON notifications FOR EACH ROW EXECUTE FUNCTION validate_notification();

-- Solo los matches necesitan un destinatario explícito. Los otros dos se derivan.
CREATE VIEW notification_inbox AS
    SELECT n.id, s.recipient_id, s.action AS kind, n.created_at, n.read_at
    FROM notifications n JOIN swipes s ON s.id = n.swipe_id
    WHERE s.cancelled_at IS NULL AND s.match_id IS NULL AND s.action IN ('like', 'super_like')
    UNION ALL
    SELECT n.id, n.match_recipient_id, 'match', n.created_at, n.read_at
    FROM notifications n JOIN matches m ON m.id = n.match_id
    WHERE m.closed_at IS NULL AND n.match_recipient_id IN (m.user_a_id, m.user_b_id)
    UNION ALL
    SELECT n.id, CASE WHEN msg.author_id = m.user_a_id THEN m.user_b_id ELSE m.user_a_id END,
           'message', n.created_at, n.read_at
    FROM notifications n
    JOIN messages msg ON msg.id = n.message_id
    JOIN conversations c ON c.id = msg.conversation_id
    JOIN matches m ON m.id = c.match_id
    WHERE m.closed_at IS NULL AND msg.author_id IN (m.user_a_id, m.user_b_id);

CREATE INDEX incoming_swipes ON swipes(recipient_id, created_at DESC);
CREATE INDEX conversation_messages ON messages(conversation_id, sent_at DESC);
CREATE INDEX matches_by_first_user ON matches(user_a_id);
CREATE INDEX matches_by_second_user ON matches(user_b_id);
COMMIT;
