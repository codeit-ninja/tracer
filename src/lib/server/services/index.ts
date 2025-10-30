import { AuthService } from './auth.service';
import { ProjectService } from './project.service';
import { SessionService } from './session.service';

export class Services {
	public auth() {
		return new AuthService();
	}

	public session() {
		return new SessionService();
	}

	public projects() {
		return new ProjectService();
	}
}
