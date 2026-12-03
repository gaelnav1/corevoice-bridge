# COREVOICE BRIDGE

Servicio central independiente de los programas operativos. No contiene el checker visual.

Configuración de producción: `SPREADSHEET_ID`, `GOOGLE_SERVICE_ACCOUNT_JSON`, `COREVOICE_ADMIN_KEY` (aleatoria, mínimo 43 caracteres). Para sesiones humanas: `COREVOICE_SESSION_SECRET` y configuración de usuarios. Secretos únicamente en el servidor; nunca en Git. GitHub Actions usa sus propios secretos.

`/admin` administra claves; `/api/identities` requiere clave de administrador; `/api/catalog` y `/api/checker` requieren identidad autorizada. La hoja privada `BRIDGE_IDENTITIES` debe tener encabezados `key_id,subject,token_hash,scopes,status,created_at,revoked_at`. No compartir esta hoja con empleados. La versión inicial permite únicamente los permisos implementados; nuevos motores y permisos se agregan mediante adaptadores.

Antes de producción: verificar conexión, generación/revocación, aislamiento de permisos y protección del acceso. Los programas externos usan la URL HTTPS central y credenciales individuales; no reciben credenciales de Google. La sesión de navegador es del dominio central, no SSO entre dominios.
