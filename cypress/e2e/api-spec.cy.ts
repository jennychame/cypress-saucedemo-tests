
interface Booking {
  firstname: string;
  lastname: string;
  totalprice: number;
  depositpaid: boolean;
  bookingdates: {
    checkin: string;
    checkout: string;
  };
  additionalneeds: string;
}

interface CreateBookingResponse {
  bookingid: number;
  booking: Booking;
}

interface AuthResponse {
  token: string;
}

describe('API CRUD Validation', () => {
  it('should create, read, update and delete a booking', () => {

    const baseUrl = 'https://restful-booker.herokuapp.com';

    const newBooking: Booking = {
      firstname: 'Jennifer',
      lastname: 'Chavez',
      totalprice: 150,
      depositpaid: true,
      bookingdates: {
        checkin: '2027-01-15',
        checkout: '2027-01-20'
      },
      additionalneeds: 'Breakfast'
    };

    const updatedBooking: Booking = {
      ...newBooking,
      firstname: 'Jenny',
      totalprice: 250
    };

    let token = '';
    let bookingId = 0;

    // Authentication
    cy.request<AuthResponse>({
      method: 'POST',
      url: `${baseUrl}/auth`,
      body: {
        username: 'admin',
        password: 'password123'
      }
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body.token).to.be.a('string').and.not.be.empty;

      token = response.body.token;
    });

    // Create Booking
    cy.request<CreateBookingResponse>({
      method: 'POST',
      url: `${baseUrl}/booking`,
      body: newBooking
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body.bookingid).to.be.a('number');
      expect(response.body.booking).to.deep.equal(newBooking);

      bookingId = response.body.bookingid;
    });

    // Read Booking
    cy.then(() => {
      return cy.request<Booking>({
        method: 'GET',
        url: `${baseUrl}/booking/${bookingId}`
      }).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.deep.equal(newBooking);
      });
    });

    // Update Booking
    cy.then(() => {
      return cy.request<Booking>({
        method: 'PUT',
        url: `${baseUrl}/booking/${bookingId}`,
        headers: {
          Cookie: `token=${token}`
        },
        body: updatedBooking
      }).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.deep.equal(updatedBooking);
      });
    });

    // Validate update
    cy.then(() => {
      return cy.request<Booking>({
        method: 'GET',
        url: `${baseUrl}/booking/${bookingId}`
      }).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body.firstname).to.eq('Jenny');
        expect(response.body.totalprice).to.eq(250);
      });
    });

    // Delete Booking
    cy.then(() => {
      return cy.request({
        method: 'DELETE',
        url: `${baseUrl}/booking/${bookingId}`,
        headers: {
          Cookie: `token=${token}`
        }
      }).then((response) => {
        expect(response.status).to.eq(201);
      });
    });

    // Confirm with GET - 404 Not Found
    cy.then(() => {
      return cy.request({
        method: 'GET',
        url: `${baseUrl}/booking/${bookingId}`,
        failOnStatusCode: false
      }).then((response) => {
        expect(response.status).to.eq(404);
      });
    });

  });
});
