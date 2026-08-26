frappe.ui.form.on('Team', {
  refresh: function(frm) {
    frm.set_query('team_member', 'team_members', function(doc) {
      return {
        filters: {
          'role': 'Employee'
        }
      };
    });
  }
});
