  let isAuthenticated = false;

  function goToMigrationReport() {

    console.log(typeof(migrationReportAccounts) + 'Hiiii');
    
    // Hide the form container
    document.getElementById('form-layout').style.display = 'none';
    // Hide the migration results page
    document.getElementById('success-message').style.display = 'none';
    // Hide the success page
    document.getElementById('success-page').style.display = 'none';
    // Hide the error report page
    document.getElementById('error-message').style.display = 'none';
    // Display the migration report page
    document.getElementById('detailreport-container').style.display = 'flex';

      // Create a dropdown menu and populate it with accountIds
      const dropdownMenu = document.createElement('select');
      dropdownMenu.style.border = '1px solid #FFF';
      // dropdownMenu.style.marginLeft = '20px';
      // dropdownMenu.style.marginRight = '20px';    
      dropdownMenu.style.backgroundColor = '#FFF';
      dropdownMenu.style.height = '20px';
    
      // Create a default option
      const defaultOption = document.createElement('option');
      defaultOption.value = '';
      defaultOption.text = 'Select Account Id';
      dropdownMenu.appendChild(defaultOption);
    
      migrationReportAccounts.forEach(accountId => {
      // console.log(accountId + ' has been');
      const option = document.createElement('option');
      option.value = accountId;
      option.text = accountId;
      dropdownMenu.appendChild(option);
    });

    // Append the dropdown menu to a container element (e.g., detailreport-container)
    const detailreportContainer = document.getElementById('generateAccountId');
    // console.log(generateAccountId);
    detailreportContainer.appendChild(dropdownMenu);

    // // Add a change event listener to the dropdown menu
    dropdownMenu.addEventListener('change', function() {
      const selectedAccountId = dropdownMenu.value;
      if (selectedAccountId !== '') {
        submitDetailReport(selectedAccountId);
      }
    });

    detailreportContainer.style.display = 'flex';
  }

    function goToFormPage() {
      // Hide the execution status container and show the form container
      document.getElementById('execution-status-container').style.display = 'none';
      //document.getElementById('success-message').style.display = 'none';
      document.getElementById('detailreport-container').style.display = 'none';
      document.getElementById('form-container').style.display = 'block';
    }

    function goToSuccessPage() {
      // window.location.href = "SuccessPage.html";
      // Hide the error page
      document.getElementById('error-message').style.display = 'none';
      // Hide the form container
      document.getElementById('form-layout').style.display = 'none';
      // Hide the migration results page
      document.getElementById('success-message').style.display = 'none';
      // Display the success page
      document.getElementById('success-page').style.display = 'flex';
    }

    function goBack() {
      window.location.href = "form.html";
    }

    function goToFormContainer() {
      // Hide the success page
      document.getElementById('success-page').style.display = 'none';
      // Hide the error page
      document.getElementById('error-message').style.display = 'none';
      // Hide the migration results page
      document.getElementById('success-message').style.display = 'none';
      // Display the form container
      // document.getElementById('form-layout').style.display = 'flex';
      window.location.href = "form.html";
    }

    function goToSuccess() {
      // Hide the error page
      document.getElementById('error-message').style.display = 'none';
      // Hide the form container
      document.getElementById('form-layout').style.display = 'none';
      // Hide the migration results page
      document.getElementById('success-message').style.display = 'none';
      // Display the success page
      document.getElementById('success-page').style.display = 'flex';
    }

      
    function handleLogout() {
      isAuthenticated = false;
      window.location.href = "login.html";
    }

    function handleLogin(event) {
      event.preventDefault();

      const username = document.getElementById('username').value;
      const password = document.getElementById('password').value;
      if (username === 'admin' && password === 'password') {
        isAuthenticated = true;
        // Show the form container and hide the login container
        document.getElementById('login-container').style.display = 'none';
        // document.getElementById('form-container').style.display = 'block';
        window.location.href = "form.html";
        // Display the logout button
        document.getElementById('logout-button').style.display = 'block';
      } else {
        // Display login error message
        document.getElementById('login-error-message').style.display = 'block';
      }

    }
    
    function validateAccountIds() {
      const accountIdInput = document.getElementById("account-id");
      let accountIds = accountIdInput.value.split(",").map(id => id.trim());

      if (accountIds.length > 5) {
          accountIds.length = 5; // Limit the array to 5 values
          accountIdInput.value = accountIds.join(", ");
      }

      const nonNumericCharacters = /[^0-9,]/; // Regular expression to match non-numeric characters

      for (let i = 0; i < accountIds.length; i++) {
          if (nonNumericCharacters.test(accountIds[i])) {
              alert("Please enter a valid account id. Account IDs can only contain numbers and commas.");
              accountIds.splice(i, 1); // Remove the invalid ID from the array
              i--; // Decrement the index to recheck the current position after removal
          }
      }

      // Remove consecutive commas (',,') while preserving single commas (',')
      let cleanedAccountIds = [];
      let consecutiveCommas = false;

      for (const id of accountIds) {
          if (id === "") {
              if (!consecutiveCommas) {
                  cleanedAccountIds.push("");
              }
              consecutiveCommas = true;
          } else {
              cleanedAccountIds.push(id);
              consecutiveCommas = false;
          }
      }

      // Set the cleaned account IDs back in the input field
      accountIdInput.value = cleanedAccountIds.join(",");
  }




    const addAccounts = [];
    const overwriteAccounts = [];
    const errorAccounts = [];
    const migrationReportAccounts = [];
    const executionStatus = [];
    let userId = ''; 
    let fromEnvironment = ''; 
    let toEnvironment = ''; 
    let encryptionValue = ''; 


    function handleSubmit(event) {
      event.preventDefault();
        
      const accountIds = document.getElementById('account-id').value.split(',');
      userId = document.getElementById('user-id').value;
      fromEnvironment = document.getElementById('fromEnvironment').value;
      toEnvironment = document.getElementById('toEnvironment').value;
      encryptionValue = document.getElementById('encryption').value; // Get the encryption preference value
      
      const data = {
        account_ids: accountIds,
        user_id: userId,
        source_connection_name: fromEnvironment,
        target_connection_name: toEnvironment,
        encrypt_personal_data: encryptionValue 
      };
      //console.log(typeof(accountIds) +'AccountIds');
      //migrationReportAccounts.push(...accountIds);
    // console.log(typeof(migrationReportAccounts));
    //   // Add an event listener to the "Migration Reports" button
    //   const migrationReportsButton = document.getElementById('migration-reports-button');
    //   migrationReportsButton.addEventListener('click', () => {
    //   const accountIds = document.getElementById('account-id').value.split(',');
    //  // goToMigrationReport(accountIds);
    // });
    //displayExecutionStatus(accountIds);

      // Disable the submit button
      document.getElementById('submit-button').disabled = true;
      // Show the loading overlay
      document.getElementById('loading-overlay').style.display = 'flex';
      // Hide the form container
      document.getElementById('form-layout').style.display = 'none';
      // Hide the success message
      document.getElementById('success-message').style.display = 'none';
      // Hide the success page
      document.getElementById('success-page').style.display = 'none';
      // Hide the error page
      document.getElementById('error-message').style.display = 'none';
      // Hide the migration report page
      document.getElementById('detailreport-container').style.display = 'none';
      
      // Reset the error message if displayed
      //document.getElementById('error-message').style.display = 'none';

      // Send a POST request to the server
      fetch('http://103.114.226.181:9091/validate_account', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
      })
      .then(response => response.json())
      .then(result => {
        // Enable the submit button
        document.getElementById('submit-button').disabled = false;
        // Hide the loading overlay
        document.getElementById('loading-overlay').style.display = 'none';
        // console.log(result.status);

        // check if error in environement name.
        if (result.status === 'Error') {
          // Display form container
          document.getElementById('form-layout').style.display = 'flex';
          // Display the error message to the user
          const errorMessage = document.getElementById('environment-error-message');
          errorMessage.style.display = 'flex';
          errorMessage.textContent = result.message; // Show the error message from the server
          // Clear the error message
          document.getElementById('form-error-message').style.display = 'none';
        }
        // console.log(JSON.stringify(result));
        else if (result[0].status ==='Success'|| result[0].status ==='Warning' || result[0].status ==='Error') {
          // console.log(JSON.stringify(result.status));
          // Hide the form container
          document.getElementById('form-layout').style.display = 'none';
          // Hide the logout button
          document.getElementById('logout-button').style.display = 'none';
          // Show the migration results page
          document.getElementById('success-message').style.display = 'flex';
        
          // Display success message
          const resultTableBody = document.getElementById('result-table').getElementsByTagName('tbody')[0];
        
          resultTableBody.innerHTML = '';
          // errorTableBody.innerHTML = '';
              
          result.forEach(result => {
          if (result) {
            // alert(JSON.stringify(result))
            const row = document.createElement('tr');

            // Create a single cell for checkbox and account id
            const cell1 = document.createElement('td');

            // const cell1 = document.createElement('td');
            const cell2 = document.createElement('td');
            cell2.style.marginRight = '5%';
            const cell3 = document.createElement('span');
            const cell4 = document.createElement('td');

            // goToMigrationReport(result.account_id);
            if (result.account_id) {
              // cell1.textContent = result.account_id;
              const accountIdSpan = document.createElement('span');
              accountIdSpan.textContent = result.account_id;

              // Create a space element to add space between the checkbox and the account ID
              const space = document.createTextNode('\u00A0');

              // cell1.classList.add('checkbox-account-cell');
              // cell1.appendChild(checkbox);
              cell1.appendChild(space);
              cell1.appendChild(accountIdSpan);
              // cell1.textContent = result.account_id; 
            }
            
            if (result.message) {
              cell2.textContent = result.message;
            }
            if (result.status) {
              cell3.textContent = result.status;

                
              // Set the appropriate class based on the status
              if (result.status === 'Success') {
                cell3.classList.add('status-success');
              } else if (result.status === 'Warning') {
                cell3.classList.add('status-warning');
              } else {
                cell3.classList.add('status-error');
              }
            }
            
            // Add appropriate action buttons based on account existence in environments
            if (result.status === 'Success') {
              const addButton = createButton('Add', goToSuccessPage, 'addButton', () => handleAddAction({...data,account_ids:[result.account_id]}));
              // console.log('Data',{...data,account_ids:[result.account_id]});
              addAccounts.push(result.account_id);
              document.body.appendChild(addButton);
              migrationReportAccounts.push(result.account_id);
              cell4.appendChild(addButton);
            } else if (result.status === 'Warning') {
              const overwriteButton = createButton('Override', goToSuccessPage, 'overwriteButton', () => handleOverwriteAction({...data,account_ids:[result.account_id]}));
              document.body.appendChild(overwriteButton);
              overwriteAccounts.push(result.account_id);
              migrationReportAccounts.push(result.account_id);
              cell4.appendChild(overwriteButton);
            } else {
              const notValidText = document.createElement('div');
              notValidText.style.border = '2px solid #B21D2A';
              notValidText.style.color = '#B21D2A';
              notValidText.style.borderRadius = '5px';
              notValidText.style.padding = '5px';
              notValidText.textContent = 'Not Valid';
              errorAccounts.push(result.account_id);
              cell4.appendChild(notValidText);
            }
            
            // row.appendChild(cell1);
            row.appendChild(cell1);
            row.appendChild(cell2);
            row.appendChild(cell3);
            row.appendChild(cell4);
            resultTableBody.appendChild(row);
            
          }
        });
    
        function createButton(text, clickHandler, id, callback) {
          const button = document.createElement('button');
          button.textContent = text;
          button.classList.add('btn', 'btn-Success');
          button.id=id;
          button.addEventListener('click', () => {
          clickHandler();
          if (callback) {
            callback();
          }
        });
        return button;
      }
    } else {
      // Show error message
      document.getElementById('error-message').style.display = 'flex';
    }
    })
    .catch(error => {
      //console.error('Error:', error);
      // Enable the submit button
      document.getElementById('submit-button').disabled = false;
      // Hide the loading overlay
      document.getElementById('loading-overlay').style.display = 'none';
      // Show error message
      document.getElementById('error-message').style.display = 'none';
      // // Show form container
      // document.getElementById('form-layout').style.display = 'flex';
      // window.location.href = "ErrorReport.html";
      // Display form container
      document.getElementById('form-layout').style.display = 'flex';
      document.getElementById('form-error-message').style.display = 'flex';
      document.getElementById('environment-error-message').style.display = 'none';

    });
    }

    // Function to handle the Add button logic
    function handleAddAction(result) {
      const addData = {
        account_ids: result.account_ids,
        user_id: result.user_id,
        source_connection_name: result.source_connection_name,
        target_connection_name: result.target_connection_name,
        encrypt_personal_data: result.encrypt_personal_data
      };

      // console.log(addData);

      // Show the loading overlay
      document.getElementById('loading-overlay').style.display = 'flex';
      // Hide the success page
      document.getElementById('success-page').style.display = 'none';

      sendRequest('http://103.114.226.181:9093/generate_insert_queries', addData);
    }

    // Function to handle the overwrite button logic
    function handleOverwriteAction(result) {
      // console.log(result);
      const overwriteData = {
        account_ids: result.account_ids,
        user_id: result.user_id,
        source_connection_name: result.source_connection_name,
        target_connection_name: result.target_connection_name,
        encrypt_personal_data: result.encrypt_personal_data
      };

      
      // console.log(overwriteData);
      // Show the loading overlay
      document.getElementById('loading-overlay').style.display = 'flex';
      // Hide the success page
      document.getElementById('success-page').style.display = 'none';
      
      sendRequest('http://103.114.226.181:9092/overwrite', overwriteData);
    }

    // Function to send the API request
    function sendRequest(apiUrl, data) {
      
      fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })
      .then(response => response.json())
      .then(result => {
        //console.log(JSON.stringify(result));
        if (result.status === 'Success' || result.status === 'Error') {
          document.getElementById('form-container').style.display = 'none';
          document.getElementById('success-message').style.display = 'none';
          document.getElementById('loading-overlay').style.display = 'none';
          document.getElementById('success-page').style.display = 'flex';

          const resultTableBody = document.getElementById('success-table').getElementsByTagName('tbody')[0];
          resultTableBody.innerHTML = '';
          //console.log(result + 'sandip');
          result.message.forEach(resultItem => {
          if (resultItem) {
            const row = document.createElement('tr');
            const cell1 = document.createElement('td');
            // cell1.style.marginLeft = '6.5%';
            const cell2 = document.createElement('td');
            cell2.style.marginRight = '20%';
            const cell3 = document.createElement('span');
            cell3.style.marginRight = '17%';
            cell3.style.padding = '10px';
            cell3.style.color = '#FFF';
        
            if (resultItem.account_id) {
              cell1.textContent = resultItem.account_id;
            }
            if (resultItem.message) {
              cell2.textContent = resultItem.message;
              // cell2.style.flexGrow = '0';
            }
            if (resultItem.status) {
              cell3.textContent = resultItem.status;
              
              // Set background color based on status value
              if (resultItem.status === 'Success') {
                // cell3.style.flexBasis = '1';
                cell3.style.backgroundColor = '#148336';
                cell3.style.borderRadius = '20px';
                cell3.style.marginBottom = '5px';
                // cell3.style.textAlign = 'center';
              } else if (resultItem.status === 'Warning') {
                // cell3.style.flexGrow = '0';
                cell3.style.backgroundColor = '#F3982B';
                cell3.style.borderRadius = '20px';
                cell3.style.marginBottom = '5px';
              } else {
                cell3.style.backgroundColor = 'red';
                cell3.style.borderRadius = '20px';
                cell3.style.marginBottom = '5px';
              }
            }
        
            row.appendChild(cell1);
            row.appendChild(cell2);
            row.appendChild(cell3);
            resultTableBody.appendChild(row);
          }
        });
        executionStatus.push(...result.execution_status);
      }
    })
    .catch(error => {
      // alert(Server Unavailable!);
      console.error('Error:', error);
      // Handle the error, show an error message, etc.
      // Hide the loading overlay
      document.getElementById('loading-overlay').style.display = 'none';
      // Hide the form container
      document.getElementById('form-layout').style.display = 'none';
      // Hide the success page
      document.getElementById('success-page').style.display = 'none';
      // Hide the error page
      document.getElementById('error-message').style.display = 'none';
      // Hide the migration report page
      document.getElementById('detailreport-container').style.display = 'none';
      // Display the migration result page
      document.getElementById('success-message').style.display = 'flex';
      alert('Server Unavailable!');
    });
    }


    function displayExecutionStatus() {
      console.log(executionStatus);
      // Create an object to store errors by account ID
      const errorsByAccountId = {};
    
      // Iterate through executionStatus and extract errors and account IDs
      executionStatus.forEach((error) => {
        const match = error.match(/(\d+) /); // Match the account ID pattern
        if (match && match[1]) {
          const accountId = match[1];
          if (!errorsByAccountId[accountId]) {
            errorsByAccountId[accountId] = [];
          }
          errorsByAccountId[accountId].push(error);
        }
      });
    
      // Get the container where you want to create the dropdown menu
      const dropdownContainer = document.getElementById('dropdown-container');
      dropdownContainer.innerHTML = ''; // Clear previous content
    
      // Create a dropdown menu for account IDs
      const dropdownMenu = document.createElement('select');
      dropdownMenu.style.border = '1px solid #FFF';
    
      // Create a default option
      const defaultOption = document.createElement('option');
      defaultOption.value = '';
      defaultOption.text = 'Select Account ID';
      dropdownMenu.appendChild(defaultOption);
    
      // Populate the dropdown menu with account IDs
      Object.keys(errorsByAccountId).forEach((accountId) => {
        const option = document.createElement('option');
        option.value = accountId;
        option.text = accountId;
        dropdownMenu.appendChild(option);
      });
    
      // Add an event listener to the dropdown menu
      dropdownMenu.addEventListener('change', function () {
        const selectedAccountId = this.value; // Get the selected account ID
        const errorTableBody = document.getElementById('error-table').getElementsByTagName('tbody')[0];
        errorTableBody.innerHTML = ''; // Clear previous errors
        const errorMessage = document.getElementById('error-msg');
    
        if (selectedAccountId === '') {
          // Handle the case when the user selects the default option
          errorMessage.textContent = `Please select an Account ID`;
        } else {
          // Handle the case when a specific Account ID is selected
          errorMessage.textContent = `Errors for Account ID ${selectedAccountId}:`;
    
          // Populate the error table with errors for the selected Account ID
          if (errorsByAccountId[selectedAccountId]) {
            errorsByAccountId[selectedAccountId].forEach((error) => {
              const errorMessageParts = error.split(' '); // Split the error message by spaces
              if (errorMessageParts.length > 1) {
                // Check if there is at least one space in the message
                const errorMessageWithoutFirstWord = errorMessageParts.slice(1).join(' ');
                const row = document.createElement('tr');
                const cell1 = document.createElement('td');
                cell1.textContent = errorMessageWithoutFirstWord;
                row.appendChild(cell1);
                errorTableBody.appendChild(row);
              } else {
                // If there's no space, just display the original error message
                const row = document.createElement('tr');
                const cell1 = document.createElement('td');
                cell1.textContent = error;
                row.appendChild(cell1);
                errorTableBody.appendChild(row);
              }
            });
          } else {
            // Handle the case when there are no errors for the selected Account ID
            const row = document.createElement('tr');
            const cell1 = document.createElement('td');
            cell1.textContent = 'No errors found for this Account ID';
            row.appendChild(cell1);
            errorTableBody.appendChild(row);
          }
        }
      });
    
      // Append the dropdown menu to the container
      dropdownContainer.appendChild(dropdownMenu);
    
      // Print the error message
      const errorMessage = document.getElementById('error-msg');
      errorMessage.textContent = '';
    
      const errorTableBody = document.getElementById('error-table').getElementsByTagName('tbody')[0];
      errorTableBody.innerHTML = ''; // Clear previous errors
    
      executionStatus.forEach((error) => {
        if (error) {
          // If executionStatus is not null, set a message
          errorMessage.textContent = `Following errors occurred while executing queries.`;
        }
        if (error) {
          const errorMessageParts = error.split(' '); // Split the error message by spaces
          if (errorMessageParts.length > 1) {
            // Check if there is at least one space in the message
            const errorMessageWithoutFirstWord = errorMessageParts.slice(1).join(' ');
            const row = document.createElement('tr');
            const cell1 = document.createElement('td');
            cell1.textContent = errorMessageWithoutFirstWord;
            row.appendChild(cell1);
            errorTableBody.appendChild(row);
          } else {
            // If there's no space, just display the original error message
            const row = document.createElement('tr');
            const cell1 = document.createElement('td');
            cell1.textContent = error;
            row.appendChild(cell1);
            errorTableBody.appendChild(row);
          }
        }
      });
    
      // Hide/show various elements as needed
      // Hide the success page
      document.getElementById('success-page').style.display = 'none';
      // Hide the form container
      document.getElementById('form-layout').style.display = 'none';
      // Hide the migration results page
      document.getElementById('success-message').style.display = 'none';
      // Implementing loading overlay
      document.getElementById('loading-overlay').style.display = 'flex';
      // Display the error page
      document.getElementById('error-message').style.display = 'flex';
      // Hide the loading overlay
      document.getElementById('loading-overlay').style.display = 'none';
    
      if (executionStatus === null || executionStatus.length === 0) {
        errorMessage.textContent = `No errors occurred while executing queries.`;
        document.getElementById('error-table').style.display = 'none';
      }
    }
    
  function submitDetailReport(event) {
    // event.preventDefault();
    // const accountIds = document.getElementById('generateAccountId').value;
    const accountIds = event;
    fetch('http://103.114.226.181:9094/api/account-details', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        account_id: accountIds
      })
    })
      .then(response => response.json())

      .then(data => {

        document.getElementById('report-table').style.display = 'flex';
        document.getElementById('report-table').getElementsByTagName('tbody')[0].innerHTML='';
        
        if (data.error) {
          const errorDiv = document.getElementById('error-div');
          errorDiv.innerHTML = data.error;
          errorDiv.style.color = 'white'; // Set the color to white

        }
        const cloudData = data.data.cloud_environment.cloud_environment || {};
        const localData = data.data.local_environment.local_environment || {};

        
        const existingTable = document.getElementById('report-table');
        
        // Iterate over each row in the table and update the cells with the corresponding values
        const entityKeys = Object.keys(cloudData);
        entityKeys.forEach(key => {
          const row = document.createElement('tr');
          const entityCell = document.createElement('td');
          entityCell.textContent = key;
          //entityCell.style.border = '1px solid black';
          row.appendChild(entityCell);

          const sourceEnvCell = document.createElement('td');
          sourceEnvCell.textContent = localData[key] || '0';
          //sourceEnvCell.style.border = '1px solid black';
          sourceEnvCell.style.marginLeft = '8%';
          row.appendChild(sourceEnvCell);

          const cloudEnvCell = document.createElement('td');
          cloudEnvCell.textContent = cloudData[key] || '0';
          //cloudEnvCell.style.border = '1px solid black';
          cloudEnvCell.style.marginLeft = '5%';
          row.appendChild(cloudEnvCell);

          const statusCell = document.createElement('span');
          const isTrue = statusCell.textContent = sourceEnvCell.textContent === cloudEnvCell.textContent ? 'Match' : 'Does not match';
          //cloudEnvCell.style.border = '1px solid black'
          statusCell.style.textAlign = 'center'; // Align data at center
          statusCell.style.marginBottom = '5px';
          statusCell.style.color = '#FFF';
          
          statusCell.classList.add('statusCell');
          if (isTrue == 'Match') {
            statusCell.style.backgroundColor = '#148336';
            statusCell.style.marginRight = '180px';
            statusCell.style.padding = '10px';
          } else {
            statusCell.style.backgroundColor = '#B21D2A';
            statusCell.style.marginRight = '115px';
            statusCell.style.padding = '10px';   
          }
          // statusCell.style.backgroundColor = isTrue? 'green' : 'red';
          row.appendChild(statusCell);

          document.getElementById('report-table').getElementsByTagName('tbody')[0].appendChild(row);
        });

      existingTable.style.display = 'flex';
      
      
      // Get the element by its id
      const staticContentElement = document.getElementById('dateAndTime');
      // Set the content of the element
      staticContentElement.textContent = '';

      const d = new Date();
      const options = { 
        day: 'numeric', 
        month: 'numeric', 
        year: 'numeric', 
        hour: 'numeric', 
        minute: 'numeric', 
        second: 'numeric', 
        hour12: false 
      };
      // Set the formatted date and time content
      staticContentElement.textContent = `The following migration report was last updated at ${d.toLocaleString('en-US', options)}`;
      // document.getElementById('dateAndTime').innerHTML = d;
      })
      
      .catch(error => console.error('Error:', error));
  } 
      
      function viewDetailReport() {
        document.getElementById("execution-status-container").addEventListener("click", function() {
          var detailReportContainer = document.getElementById("detail-report-container");
          document.getElementById('execution-status-container').style.display = 'none';
          document.getElementById("report-table").style.display = "none"; 
          document.getElementById('error-div').innerHTML = '';
          document.getElementById("myForm").reset();
          detailReportContainer.style.display = "block";
        });
      }

      function init() {
        // Check if the user is authenticated
        if (isAuthenticated) {
          // User is authenticated, show the form container
          document.getElementById('form-container').style.display = 'block';
          document.getElementById('logout-button').style.display = 'block';
        } else {
          // User is not authenticated, show the login container
          document.getElementById('login-container').style.display = 'block';
        }

        window.addEventListener('DOMContentLoaded', init);
      }

      



      async function executeAll() {
        try {
          const addAccountsToExecute = addAccounts.filter(account => {
            const index = addAccounts.indexOf(account);
            const statusCell = document.querySelectorAll('.status-success')[index];
            return statusCell.textContent === 'Success';
          });
      
          const overwriteAccountsToExecute = overwriteAccounts.filter(account => {
            const index = overwriteAccounts.indexOf(account);
            const statusCell = document.querySelectorAll('.status-warning')[index];
            return statusCell.textContent === 'Warning';
          });
      
          const accountsToExecute = errorAccounts.filter(account => {
            const index = errorAccounts.indexOf(account);
            const statusCell = document.querySelectorAll('.status-error')[index];
            // Only include accounts with non-null status
            return statusCell && statusCell.textContent !== null;
          });
      
          document.getElementById('success-message').style.display = 'none';
          document.getElementById('loading-overlay').style.display = 'flex';
      
          const promises = [];
      
          if (addAccountsToExecute.length > 0) {
            promises.push(executeApiCalls('http://103.114.226.181:9093/generate_insert_queries', addAccountsToExecute));
          }
      
          if (overwriteAccountsToExecute.length > 0) {
            promises.push(executeApiCalls('http://103.114.226.181:9092/overwrite', overwriteAccountsToExecute));
          }
      
          if (accountsToExecute.length > 0) {
            // Handle the accounts with non-null status as needed
          }
      
          if (promises.length === 0) {
            // No API calls to make, you can handle this case as needed
          } else {
            const result = Promise.all(promises);
      
            result.then(results => {

                displayResults(results[0]);
                displayResults(results[1]);
                
            });
          }
        } catch (error) {
          console.error('Error in API calls:', error);
        }
      }
      
      
      async function executeApiCalls(apiUrl, accountIds) {
    const data = {
      account_ids: accountIds,
      user_id: userId,
      source_connection_name: fromEnvironment,
      target_connection_name: toEnvironment,
      encrypt_personal_data: encryptionValue,
    };

    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      return response.json();
    } catch (error) {
      console.error('Error in API call:', error);
      
      // Handle the error, show an error message, etc.
      // Hide the loading overlay
      document.getElementById('loading-overlay').style.display = 'none';
      // Hide the form container
      document.getElementById('form-layout').style.display = 'none';
      // Hide the success page
      document.getElementById('success-page').style.display = 'none';
      // Hide the error page
      document.getElementById('error-message').style.display = 'none';
      // Hide the migration report page
      document.getElementById('detailreport-container').style.display = 'none';
      // Display the migration result page
      document.getElementById('success-message').style.display = 'flex';
      alert('Server Unavailable!');
      return null; // Indicate API call failure
    }
  }
      
  function displayResults(results) {
    // Check if results is empty or null
    if (!results || results.length === 0) {
      return;
    }
        const resultTableBody = document.getElementById('success-table').getElementsByTagName('tbody')[0];

          results.message.forEach(resultItem => {
            if (resultItem) {
              const row = document.createElement('tr');
              const cell1 = document.createElement('td');
              const cell2 = document.createElement('td');
              cell2.style.marginRight = '20%';
              const cell3 = document.createElement('span');
              cell3.style.marginRight = '17%';
              cell3.style.padding = '10px';
              cell3.style.color = '#FFF';
      
      
              if (resultItem.account_id) {
                cell1.textContent = resultItem.account_id;
              }
              if (resultItem.message) {
                cell2.textContent = resultItem.message;
              }
              if (resultItem.status) {
                cell3.textContent = resultItem.status;
                cell3.style.backgroundColor = getColorForStatus(resultItem.status);
                cell3.style.borderRadius = '20px';
                cell3.style.marginBottom = '5px';
              }
      
              row.appendChild(cell1);
              row.appendChild(cell2);
              row.appendChild(cell3);
              resultTableBody.appendChild(row);
              
            }
          });
          executionStatus.push(...results.execution_status);

        document.getElementById('form-layout').style.display = 'none';
        document.getElementById('success-message').style.display = 'none';
        document.getElementById('loading-overlay').style.display = 'none';
        document.getElementById('success-page').style.display = 'flex';
      }

      function getColorForStatus(status) {
        if (status === 'Success') {
          return '#148336';
        } else if (status === 'Warning') {
          return '#F3982B';
        } else {
          return 'red';
        }
      }
